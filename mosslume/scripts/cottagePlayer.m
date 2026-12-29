#import <AppKit/AppKit.h>
#import <WebKit/WebKit.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>

@interface CottagePlayer : NSObject <NSApplicationDelegate, WKScriptMessageHandler>
@property(strong) NSWindow *window;
@property(strong) NSTask *game;
@end

@implementation CottagePlayer
- (void)applicationDidFinishLaunching:(NSNotification *)notification {
    NSMenu *menu=[NSMenu new];
    NSMenuItem *item=[menu addItemWithTitle:@"Mosslume Play" action:nil keyEquivalent:@""];
    NSMenu *actions=[NSMenu new];
    [actions addItemWithTitle:@"关闭窗口" action:@selector(performClose:) keyEquivalent:@"w"];
    [actions addItemWithTitle:@"退出 Mosslume Play" action:@selector(terminate:) keyEquivalent:@"q"];
    item.submenu=actions;
    NSApp.mainMenu=menu;
    WKWebViewConfiguration *config=[WKWebViewConfiguration new];
    [config.userContentController addScriptMessageHandler:self name:@"mosslume"];
    NSDictionary *checkpoint=[NSUserDefaults.standardUserDefaults dictionaryForKey:@"Cottage"];
    if (checkpoint && [NSJSONSerialization isValidJSONObject:checkpoint]) {
        NSData *data=[NSJSONSerialization dataWithJSONObject:checkpoint options:0 error:nil];
        NSString *value=[[NSString alloc] initWithData:data encoding:NSUTF8StringEncoding];
        [config.userContentController addUserScript:[[WKUserScript alloc] initWithSource:[@"window.previousCottage=" stringByAppendingString:value] injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
    }
    CGFloat h=MIN(820, NSScreen.mainScreen.visibleFrame.size.height-65);
    CGFloat w=MAX(520,(h-224)*4/3+52);
    self.window=[[NSWindow alloc] initWithContentRect:NSMakeRect(0,0,w,h) styleMask:NSWindowStyleMaskTitled|NSWindowStyleMaskClosable|NSWindowStyleMaskMiniaturizable|NSWindowStyleMaskResizable backing:NSBackingStoreBuffered defer:NO];
    self.window.releasedWhenClosed=NO;
    self.window.title=@"Mosslume Play · 第一间木屋";
    self.window.contentMinSize=NSMakeSize(480,546);
    WKWebView *view=[[WKWebView alloc] initWithFrame:self.window.contentView.bounds configuration:config];
    self.window.contentView=view;
    NSURL *dir=[NSBundle.mainBundle.resourceURL URLByAppendingPathComponent:@"Play" isDirectory:YES];
    [view loadFileURL:[dir URLByAppendingPathComponent:@"index.html"] allowingReadAccessToURL:dir];
    [self.window center];
    [self.window makeKeyAndOrderFront:nil];
    [NSApp activateIgnoringOtherApps:YES];
}
- (BOOL)applicationShouldTerminateAfterLastWindowClosed:(NSApplication *)sender {return YES;}
- (void)notice:(NSString *)text {
    NSAlert *alert=[NSAlert new];
    alert.messageText=@"Mosslume · 伙伴模组";
    alert.informativeText=text;
    [alert runModal];
}
- (void)pickRuntime {
    if(self.game.running){[self notice:@"游戏已经启动。请先退出游戏再重试。"];return;}
    NSOpenPanel *panel=[NSOpenPanel openPanel];
    panel.allowedContentTypes=@[UTTypeApplicationBundle];
    panel.message=@"选择你已安装且信任的 Mosslume 0.5.2（Apple 芯片版）。将使用它的运行库启动 Steam 游戏，使用单独存档。";
    panel.prompt=@"使用此运行库启动";
    if([panel runModal]!=NSModalResponseOK)return;
    NSString *contents=[panel.URL.path stringByAppendingPathComponent:@"Contents"];
    NSString *base=[contents stringByAppendingPathComponent:@"Resources/Game"];
    NSDictionary *info=[NSDictionary dictionaryWithContentsOfFile:[contents stringByAppendingPathComponent:@"Info.plist"]];
    if(![info[@"CFBundleShortVersionString"] hasPrefix:@"0.5.2"] || ![info[@"MosslumeJavaArchitecture"] isEqualToString:@"arm64"]){
        [self notice:@"请选择 0.5.2 版本的 Mosslume.app。离线木屋试玩无需额外运行库。"];return;
    }
    for(NSString *file in @[@"jre/bin/java",@"Necesse-source-built-1.3.3.jar",@"lib/mosslume-byte-buddy-agent.jar",@"res.data",@"lib/agentscope-core-2.0.4.jar"]){
        if(![NSFileManager.defaultManager isReadableFileAtPath:[base stringByAppendingPathComponent:file]]){
            [self notice:@"所选应用缺少游戏组件，请使用完整的原运行库。"];return;
        }
    }
    NSTask *task=[NSTask new];
    task.executableURL=[NSBundle.mainBundle URLForAuxiliaryExecutable:@"MosslumeLauncher"];
    NSMutableDictionary *env=NSProcessInfo.processInfo.environment.mutableCopy;
    [env removeObjectForKey:@"MOSSLUME_PROFILE"];
    env[@"MOSSLUME_SELECTED_GAME"]=base;
    task.environment=env;
    NSError *error=nil;
    if(![task launchAndReturnError:&error]){[self notice:error.localizedDescription];return;}
    self.game=task;
}
- (void)userContentController:(WKUserContentController *)controller didReceiveScriptMessage:(WKScriptMessage *)message {
    if(!message.frameInfo.isMainFrame||!message.frameInfo.request.URL.isFileURL)return;
    if([message.body isEqual:@"choose"]){[self pickRuntime];return;}
    if(![message.body isKindOfClass:NSDictionary.class])return;
    NSString *text=message.body[@"save"];
    if(![text isKindOfClass:NSString.class]||text.length>256)return;
    id value=[NSJSONSerialization JSONObjectWithData:[text dataUsingEncoding:NSUTF8StringEncoding] options:0 error:nil];
    if(![value isKindOfClass:NSDictionary.class] || [value count]!=6)return;
    for(NSString *key in @[@"version",@"cut",@"mined",@"opened",@"build",@"inside"])
        if(![value[key] isKindOfClass:NSNumber.class])return;
    [NSUserDefaults.standardUserDefaults setObject:value forKey:@"Cottage"];
}
@end

int main(void){
    @autoreleasepool {
        NSApplication *app=NSApplication.sharedApplication;
        [app setActivationPolicy:NSApplicationActivationPolicyRegular];
        __attribute__((objc_precise_lifetime)) CottagePlayer *player=[CottagePlayer new];
        app.delegate=player;
        [app run];
    }
    return 0;
}
