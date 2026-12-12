package dev.air.study;
import static org.junit.Assert.*;
import org.junit.Test;
public class DrillTest {
    @Test public void marksAllOptionsAndSkips() {
        for(int answer=0;answer<4;answer++){
            for(int pick=-1;pick<4;pick++)
                assertEquals(pick<0?0:pick==answer?4:-1,Drill.points(pick,answer));
        }
    }
    @Test(expected=IllegalArgumentException.class) public void rejectsInvalidKey(){Drill.points(0,4);}
}
