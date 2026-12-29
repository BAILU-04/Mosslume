package localforest.tasks;

import java.util.UUID;
import necesse.engine.save.LoadData;
import necesse.engine.save.SaveData;

/** A persisted intent, never a second inventory or a serialized native job. */
public final class CompanionTask {
    public enum State { QUEUED, RUNNING, BLOCKED, PAUSED, SUCCEEDED, CANCELLED, FAILED }
    public final String id;
    public final String action;
    public final int tileX, tileY, amount;
    public final long createdAt;
    // Retry time belongs to the latest attempt, not to the age of the saved order.
    public final long attemptStartedAt;
    public State state;
    public String message;
    public int completedSteps;
    public long changedAt;

    public CompanionTask(String action, int x, int y, int amount, long now) {
        this(UUID.randomUUID().toString(), action, x, y, amount, now, State.QUEUED, "等待执行", 0, now);
    }
    private CompanionTask(String id,String action,int x,int y,int amount,long created,State state,String message,int steps,long changed) {
        this.id=id;this.action=action;tileX=x;tileY=y;this.amount=amount;createdAt=created;
        attemptStartedAt=changed;this.state=state;this.message=message;completedSteps=steps;changedAt=changed;
    }
    public boolean canResume(){
        if(state!=State.PAUSED && state!=State.BLOCKED)return false;
        if(action==null || id==null || id.isBlank() || amount!=1 || completedSteps<0)return false;
        return switch(action){
            case "FOLLOW","GUARD","HOME","WORK","HARVEST","FORESTRY","HAUL" -> true;
            default -> false;
        };
    }
    public CompanionTask resumed(long now){
        if(!canResume())throw new IllegalStateException("Task cannot be resumed");
        // A new object detaches callbacks from the previous native job. The order stays the same.
        return new CompanionTask(id,action,tileX,tileY,amount,createdAt,State.QUEUED,"正在重新检查任务",completedSteps,now);
    }
    public boolean terminal(){return state==State.SUCCEEDED||state==State.CANCELLED||state==State.FAILED;}
    public void transition(State next,String why,long now){
        // A late native callback must not reopen an already settled task.
        if(terminal())return;
        state=next;message=why;changedAt=now;
    }
    public SaveData save(){
        SaveData s=new SaveData("task");s.addSafeString("id",id);s.addSafeString("action",action);
        s.addInt("x",tileX);s.addInt("y",tileY);s.addInt("amount",amount);s.addLong("created",createdAt);
        s.addSafeString("state",state.name());s.addSafeString("message",message);s.addInt("steps",completedSteps);s.addLong("changed",changedAt);return s;
    }
    public static CompanionTask load(LoadData s){
        String savedState=s.getSafeString("state","PAUSED");
        State state=null;
        for(State candidate:State.values()){
            if(candidate.name().equals(savedState)){state=candidate;break;}
        }
        // An unknown state may represent work that already ran. Never replay it.
        boolean unsupported=state==null;
        if(unsupported)state=State.FAILED;
        CompanionTask t=new CompanionTask(s.getSafeString("id"),s.getSafeString("action"),s.getInt("x",0),s.getInt("y",0),s.getInt("amount",1),s.getLong("created",0),state,s.getSafeString("message",""),s.getInt("steps",0),s.getLong("changed",0));
        if(unsupported)t.message="无法识别存档中的任务状态，已停止执行。请核对仓库后重新安排。";
        // Native sequences and reservations are deliberately not replayed after load.
        if(!t.terminal())t.transition(State.PAUSED,"存档已恢复；点击继续以重新校验任务",t.changedAt);
        return t;
    }
}
