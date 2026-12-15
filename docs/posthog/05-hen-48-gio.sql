SELECT due_week, scheduled, opened, answered, solo,
       round(100.0 * opened / scheduled, 1) AS return_estimate_pct,
       CASE WHEN answered >= 30 THEN round(100.0 * solo / answered, 1) END AS solo_pct
FROM (
    SELECT toInt(properties.cohort) AS due_week,
           sum(CASE WHEN event = 'transfer_scheduled' THEN 1 ELSE 0 END) AS scheduled,
           sum(CASE WHEN event = 'transfer_started' THEN 1 ELSE 0 END) AS opened,
           sum(CASE WHEN event = 'transfer_checked' THEN 1 ELSE 0 END) AS answered,
           sum(CASE WHEN event = 'transfer_checked' AND properties.outcome = 'independent' THEN 1 ELSE 0 END) AS solo
    FROM events
    WHERE properties.subject = 'english' AND properties.schema_version = 1
      AND event IN ('transfer_scheduled', 'transfer_started', 'transfer_checked')
      AND (event = 'transfer_scheduled' OR (properties.exposure = 'first' AND properties.within_week = true))
      AND toInt(properties.cohort) BETWEEN floor((toUnixTimestamp(now()) + 259200) / 604800) - 11
                                     AND floor((toUnixTimestamp(now()) + 259200) / 604800) - 2
    GROUP BY due_week
    HAVING scheduled >= 30
) AS cohorts
ORDER BY due_week DESC
