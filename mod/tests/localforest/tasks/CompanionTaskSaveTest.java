package localforest.tasks;

/** Standalone save-format checks; no running game, model or credentials required. */
public final class CompanionTaskSaveTest {
    private static void check(boolean ok,String message){if(!ok)throw new AssertionError(message);}
    public static void main(String[] args){
        CompanionTask live=new CompanionTask("HARVEST",12,34,1,12345);
        live.transition(CompanionTask.State.RUNNING,"采收中：玩家的“营地”",12350);live.completedSteps=2;
        CompanionTask restored=CompanionTask.load(live.save().toLoadData());
        check(restored.id.equals(live.id),"Task identity changed");
        check(restored.action.equals("HARVEST")&&restored.tileX==12&&restored.tileY==34,"Target changed");
        check(restored.state==CompanionTask.State.PAUSED,"Unfinished native job must not auto-replay");
        check(restored.completedSteps==2,"Actual progress lost");
        for(CompanionTask.State state:new CompanionTask.State[]{CompanionTask.State.SUCCEEDED,CompanionTask.State.CANCELLED,CompanionTask.State.FAILED}){
            live=new CompanionTask("HARVEST",12,34,1,12345);
            live.transition(state,"已处理：中文/quote\"",12360);
            CompanionTask loaded=CompanionTask.load(live.save().toLoadData());
            check(loaded.state==state&&loaded.message.equals(live.message),"Terminal state or text changed");
            loaded.transition(CompanionTask.State.RUNNING,"late callback",12361);
            check(loaded.state==state&&loaded.changedAt==12360&&loaded.message.equals(live.message),"Terminal task reopened");
        }
        var unknown=new necesse.engine.save.SaveData("task");
        unknown.addSafeString("id","older");unknown.addSafeString("action","HARVEST");
        unknown.addInt("x",12);unknown.addInt("y",34);unknown.addInt("amount",1);
        unknown.addLong("created",10);unknown.addLong("changed",20);unknown.addSafeString("message","...");
        unknown.addSafeString("state","UNKNOWN_JOB");unknown.addInt("steps",2);
        CompanionTask stopped=CompanionTask.load(unknown.toLoadData());
        check(stopped.terminal()&&stopped.state==CompanionTask.State.FAILED,"Unknown work must never replay");
        check(stopped.completedSteps==2&&stopped.id.equals("older"),"Evidence lost on incompatible state");
        check(CompanionTask.load(stopped.save().toLoadData()).message.equals(stopped.message),"Stop reason lost");
        System.out.println("PASS: stable task ID/target, safe resume gate, immutable terminal states, unknown state fallback, progress, Unicode save round trip");
    }
}
