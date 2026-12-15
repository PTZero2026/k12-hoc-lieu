SELECT flow_key, step_key, method_key, count() AS helped_steps,
       sum(checked) AS tried_quiz, sum(passed) AS passed_quiz,
       sum(resolved) AS resolved_original,
       round(100.0 * sum(resolved) / count(), 1) AS resolved_pct
FROM (
    SELECT distinct_id, properties.flow AS flow_key, properties.step AS step_key,
           properties.turn AS turn_no, properties.method AS method_key,
           max(CASE WHEN event = 'help_checked' THEN 1 ELSE 0 END) AS checked,
           max(CASE WHEN event = 'help_checked' AND properties.passed = true THEN 1 ELSE 0 END) AS passed,
           max(CASE WHEN event = 'help_resolved' THEN 1 ELSE 0 END) AS resolved
    FROM events
    WHERE properties.subject = 'english' AND properties.schema_version = 1
      AND timestamp >= now() - INTERVAL 28 DAY
      AND properties.flow IN ('daily', 'quick', 'role', 'dialogue')
      AND properties.step != 'voice'
      AND properties.method IN ('hearing', 'words', 'grammar', 'fluency', 'reason')
    GROUP BY distinct_id, flow_key, step_key, turn_no, method_key
    HAVING max(CASE WHEN event = 'help_requested' THEN 1 ELSE 0 END) = 1
       AND max(timestamp) < now() - INTERVAL 30 MINUTE
) AS help
GROUP BY flow_key, step_key, method_key
HAVING count() >= 30
ORDER BY flow_key, step_key, resolved_pct
