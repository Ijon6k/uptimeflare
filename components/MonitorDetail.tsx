import { Tooltip } from '@mantine/core'
import { MonitorState, MonitorTarget } from '@/types/config'
import DetailChart from './DetailChart'
import DetailBar from './DetailBar'
import { getColor } from '@/util/color'
import { maintenances } from '@/uptime.config'
import { useTranslation } from 'react-i18next'

export default function MonitorDetail({
  monitor,
  state,
}: {
  monitor: MonitorTarget
  state: MonitorState
}) {
  const { t } = useTranslation('common')

  if (!state.latency[monitor.id])
    return (
      <div className="monitor-row-head">
        <span className="monitor-name">{monitor.name}</span>
        <span className="font-mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          {t('No data available')}
        </span>
      </div>
    )

  const isDown = state.incident[monitor.id].slice(-1)[0].end === null
  let dotColor = isDown ? '#fda4af' : '#86efac'

  // Override indicator color if monitor is in active maintenance
  const now = new Date()
  const hasMaintenance = maintenances
    .filter((m) => now >= new Date(m.start) && (!m.end || now <= new Date(m.end)))
    .find((maintenance) => maintenance.monitors?.includes(monitor.id))
  if (hasMaintenance) {
    dotColor = '#fcd34d'
  }

  let totalTime = Date.now() / 1000 - state.incident[monitor.id][0].start[0]
  let downTime = 0
  for (let incident of state.incident[monitor.id]) {
    downTime += (incident.end ?? Date.now() / 1000) - incident.start[0]
  }

  const uptimePercent = (((totalTime - downTime) / totalTime) * 100).toPrecision(4)

  const statusDot = <span className="status-dot" style={{ backgroundColor: dotColor }} />

  const monitorNameElement = monitor.statusPageLink ? (
    <a href={monitor.statusPageLink} target="_blank" rel="noopener noreferrer" className="monitor-name">
      {statusDot}
      <span>{monitor.name}</span>
    </a>
  ) : (
    <span className="monitor-name">
      {statusDot}
      <span>{monitor.name}</span>
    </span>
  )

  return (
    <>
      <div className="monitor-row-head">
        {monitor.tooltip ? (
          <Tooltip label={monitor.tooltip}>{monitorNameElement}</Tooltip>
        ) : (
          monitorNameElement
        )}

        <span className="monitor-uptime" style={{ color: getColor(uptimePercent, true) }}>
          {t('Overall', { percent: uptimePercent })}
        </span>
      </div>

      <DetailBar monitor={monitor} state={state} />
      {!monitor.hideLatencyChart && <DetailChart monitor={monitor} state={state} />}
    </>
  )
}
