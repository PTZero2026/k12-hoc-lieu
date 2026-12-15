SELECT properties.flow AS flow_key, properties.grade AS grade_key,
       properties.lesson AS lesson_no, properties.step AS step_key,
       properties.source AS assessed_by,
       count() AS answers,
       sum(CASE WHEN properties.outcome = 'needs_help' THEN 1 ELSE 0 END) AS needs_help,
       sum(CASE WHEN properties.outcome = 'guided' THEN 1 ELSE 0 END) AS guided,
       round(100.0 * sum(CASE WHEN properties.outcome = 'independent' THEN 1 ELSE 0 END) / count(), 1) AS independent_pct
FROM events
WHERE properties.subject = 'english' AND properties.schema_version = 1
  AND timestamp >= now() - INTERVAL 28 DAY
  AND event = 'step_completed' AND properties.seen = false
  AND properties.flow IN ('studio', 'daily', 'quick', 'role', 'dialogue', 'listening')
  AND properties.step IN ('listen', 'pick', 'talk', 'use', 'ask', 'verify', 'dialogue', 'question')
  AND properties.outcome IN ('independent', 'guided', 'needs_help')
GROUP BY flow_key, grade_key, lesson_no, step_key, assessed_by
HAVING count() >= 30
ORDER BY independent_pct, needs_help DESC
