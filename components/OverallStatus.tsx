import { MaintenanceConfig, MonitorTarget } from '@/types/config'
import { Collapse } from '@mantine/core'
import { useEffect, useState } from 'react'
import MaintenanceAlert from './MaintenanceAlert'
import { useTranslation } from 'react-i18next'

function useWindowVisibility() {
  const [isVisible, setIsVisible] = useState(true)
  useEffect(() => {
    const handleVisibilityChange = () => setIsVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', handleVisibilityChange)
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange)
  }, [])
  return isVisible
}

export default function OverallStatus({
  state,
  maintenances,
  monitors,
}: {
  state: { overallUp: number; overallDown: number; lastUpdate: number }
  maintenances: MaintenanceConfig[]
  monitors: MonitorTarget[]
}) {
  const { t } = useTranslation('common')

  let statusString = ''
  let dotColor = '#fda4af'
  if (state.overallUp === 0 && state.overallDown === 0) {
    statusString = t('No data yet')
    dotColor = '#7e8594'
  } else if (state.overallUp === 0) {
    statusString = t('All systems not operational')
  } else if (state.overallDown === 0) {
    statusString = t('All systems operational')
    dotColor = '#86efac'
  } else {
    statusString = t('Some systems not operational', {
      down: state.overallDown,
      total: state.overallUp + state.overallDown,
    })
    dotColor = '#fcd34d'
  }

  const [openTime] = useState(Math.round(Date.now() / 1000))
  const [currentTime, setCurrentTime] = useState(Math.round(Date.now() / 1000))
  const isWindowVisible = useWindowVisibility()
  const [expandUpcoming, setExpandUpcoming] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isWindowVisible) return
      const nowSec = Math.round(Date.now() / 1000)
      if (nowSec - state.lastUpdate > 300 && nowSec - openTime > 30) {
        window.location.reload()
      }
      setCurrentTime(nowSec)
    }, 1000)
    return () => clearInterval(interval)
  }, [isWindowVisible, openTime, state.lastUpdate])

  const elapsed = Math.max(0, currentTime - state.lastUpdate)
  const secondsIntoCycle = elapsed % 60
  const nextCheckIn = 60 - secondsIntoCycle
  const progressPercent = (secondsIntoCycle / 60) * 100

  const now = new Date()

  const activeMaintenances: (Omit<MaintenanceConfig, 'monitors'> & {
    monitors?: MonitorTarget[]
  })[] = maintenances
    .filter((m) => now >= new Date(m.start) && (!m.end || now <= new Date(m.end)))
    .map((maintenance) => ({
      ...maintenance,
      monitors: maintenance.monitors?.map(
        (monitorId) => monitors.find((mon) => monitorId === mon.id)!
      ),
    }))

  const upcomingMaintenances: (Omit<MaintenanceConfig, 'monitors'> & {
    monitors?: (MonitorTarget | undefined)[]
  })[] = maintenances
    .filter((m) => now < new Date(m.start))
    .map((maintenance) => ({
      ...maintenance,
      monitors: maintenance.monitors?.map(
        (monitorId) => monitors.find((mon) => monitorId === mon.id)!
      ),
    }))

  return (
    <>
      {/* Razor-thin 1px fixed poll countdown progress bar */}
      <div className="poll-progress-track" aria-hidden="true">
        <div className="poll-progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>

      <section className="dashboard-container">
        <div className="status-strip">
          <div className="status-strip-left">
            <span className="status-dot" style={{ backgroundColor: dotColor }} />
            <h1 className="status-heading">{statusString}</h1>
          </div>

          <div className="status-strip-meta">
            <span>
              {t('Last updated on', {
                date: new Date(state.lastUpdate * 1000).toLocaleString(),
                seconds: elapsed,
              })}
            </span>
            <span className="status-meta-sep">|</span>
            <span className="next-check">next check: {nextCheckIn}s</span>
          </div>
        </div>

        {/* Upcoming Maintenance */}
        {upcomingMaintenances.length > 0 && (
          <div style={{ marginTop: 12 }}>
            <div className="font-mono" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {t('upcoming maintenance', { count: upcomingMaintenances.length })}{' '}
              <span
                style={{
                  color: 'var(--accent-lavender)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
                onClick={() => setExpandUpcoming(!expandUpcoming)}
              >
                {expandUpcoming ? t('Hide') : t('Show')}
              </span>
            </div>

            <Collapse in={expandUpcoming}>
              {upcomingMaintenances.map((maintenance, idx) => (
                <MaintenanceAlert key={`upcoming-${idx}`} maintenance={maintenance} upcoming />
              ))}
            </Collapse>
          </div>
        )}

        {/* Active Maintenance */}
        {activeMaintenances.map((maintenance, idx) => (
          <MaintenanceAlert key={`active-${idx}`} maintenance={maintenance} />
        ))}
      </section>
    </>
  )
}
