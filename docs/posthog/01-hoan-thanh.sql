SELECT flow_key, grade_key, resumed_run,
       count() AS starts, sum(finished) AS finishes,
       round(100.0 * sum(finished) / count(), 1) AS finished_pct
FROM (
    SELECT distinct_id, properties.flow AS flow_key,
           min(CASE WHEN event = 'lesson_started' THEN properties.grade END) AS grade_key,
           max(CASE WHEN event = 'lesson_started' AND properties.resumed = true THEN 1 ELSE 0 END) AS resumed_run,
           max(CASE WHEN event = 'lesson_completed' THEN 1 ELSE 0 END) AS finished
    FROM events
    WHERE properties.subject = 'english' AND properties.schema_version = 1
      AND timestamp >= now() - INTERVAL 28 DAY
    GROUP BY distinct_id, flow_key
    HAVING max(CASE WHEN event = 'lesson_started' THEN 1 ELSE 0 END) = 1
       AND max(timestamp) < now() - INTERVAL 30 MINUTE
) AS sessions
GROUP BY flow_key, grade_key, resumed_run
HAVING count() >= 30
ORDER BY flow_key, grade_key, resumed_run
