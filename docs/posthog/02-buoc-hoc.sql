SELECT flow_key, grade_key, turn_no, step_key,
       count() AS starts, sum(fault) AS device_runs,
       sum(asked) AS asked_runs, sum(retried) AS retry_runs,
       sum(1 - finished) AS unfinished,
       round(100.0 * sum((1 - finished) * (1 - fault)) / count(), 1) AS unfinished_no_fault_pct
FROM (
    SELECT distinct_id, properties.flow AS flow_key, properties.grade AS grade_key,
           properties.turn AS turn_no, properties.step AS step_key,
           max(CASE WHEN event = 'step_completed' THEN 1 ELSE 0 END) AS finished,
           max(CASE WHEN event = 'device_error' THEN 1 ELSE 0 END) AS fault,
           max(CASE WHEN event = 'help_requested' THEN 1 ELSE 0 END) AS asked,
           max(CASE WHEN event = 'answer_retried' THEN 1 ELSE 0 END) AS retried
    FROM events
    WHERE properties.subject = 'english' AND properties.schema_version = 1
      AND timestamp >= now() - INTERVAL 28 DAY
    GROUP BY distinct_id, flow_key, grade_key, turn_no, step_key
    HAVING max(CASE WHEN event = 'step_started' THEN 1 ELSE 0 END) = 1
       AND max(timestamp) < now() - INTERVAL 30 MINUTE
) AS steps
GROUP BY flow_key, grade_key, turn_no, step_key
HAVING count() >= 30
ORDER BY unfinished_no_fault_pct DESC, starts DESC
