package dev.air.study;

import org.json.*;
import java.util.Arrays;
import java.util.UUID;

final class Drill {
    final JSONArray rows;
    final int[] answers;
    final boolean[] visited;
    final boolean[] marked;
    final String chapterId, id, mode;
    final long started, durationSec;
    final boolean instant;
    int position;

    Drill(String chapterId, JSONArray rows) {
        this(chapterId, rows, false, "chapter_drill");
    }

    Drill(String chapterId, JSONArray rows, boolean instant) {
        this(chapterId, rows, instant, "chapter_drill");
    }

    Drill(String referenceId, JSONArray rows, boolean instant, String mode) {
        this.chapterId = referenceId;
        this.rows = rows;
        this.instant = instant && !"full_pyq".equals(mode);
        this.mode = mode;
        this.durationSec = "full_pyq".equals(mode) ? 180L * 60L : Math.max(60L, rows.length() * 60L);
        id = UUID.randomUUID().toString();
        started = System.currentTimeMillis();
        answers = new int[rows.length()];
        visited = new boolean[rows.length()];
        marked = new boolean[rows.length()];
        Arrays.fill(answers, -1);
    }

    long remainingSec() {
        long elapsed = (System.currentTimeMillis() - started) / 1000L;
        return Math.max(0L, durationSec - elapsed);
    }

    static int points(int selected, int correct) {
        if (selected < -1 || selected > 3 || correct < 0 || correct > 3) throw new IllegalArgumentException("Invalid option.");
        return selected == -1 ? 0 : selected == correct ? 4 : -1;
    }

    JSONObject result() throws JSONException {
        int score = 0, attempted = 0, correct = 0;
        JSONObject responses = new JSONObject();
        for (int i = 0; i < answers.length; i++) {
            JSONObject q = rows.getJSONObject(i);
            int delta = points(answers[i], q.getInt("correct_index"));
            score += delta;
            if (answers[i] >= 0) attempted++;
            if (delta == 4) correct++;
            responses.put(q.getString("id"), new JSONObject().put("position", i)
                    .put("selected_index", answers[i] >= 0 ? answers[i] : JSONObject.NULL)
                    .put("visited", visited[i]).put("marked_for_review", marked[i]));
        }
        return new JSONObject().put("id", id).put("mode", mode).put("reference_id", chapterId)
                .put("score", score).put("max_score", answers.length * 4)
                .put("accuracy", attempted == 0 ? 0 : Math.round(correct * 10000.0 / attempted) / 100.0)
                .put("time_taken_sec", Math.max(0, (System.currentTimeMillis() - started) / 1000))
                .put("responses", responses);
    }
}
