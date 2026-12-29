import Head from 'next/head'

import { Archivo, JetBrains_Mono } from 'next/font/google'
import { MonitorTarget } from '@/types/config'
import { maintenances, pageConfig } from '@/uptime.config'
import OverallStatus from '@/components/OverallStatus'
import Header from '@/components/Header'
import MonitorList from '@/components/MonitorList'
import { Center, Text } from '@mantine/core'
import MonitorDetail from '@/components/MonitorDetail'
import Footer from '@/components/Footer'
import { useTranslation } from 'react-i18next'
import { CompactedMonitorStateWrapper, getFromStore } from '@/worker/src/store'

export const runtime = 'experimental-edge'
const archivo = Archivo({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-archivo' })
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jb-mono',
})

export default function Home({
  compactedStateStr,
  monitors,
}: {
  compactedStateStr: string
  monitors: MonitorTarget[]
  tooltip?: string
  statusPageLink?: string
}) {
  const { t } = useTranslation('common')
  let state = new CompactedMonitorStateWrapper(compactedStateStr).uncompact()

  // Specify monitorId in URL hash to view a specific monitor (can be used in iframe)
  const monitorId = window.location.hash.substring(1)
  if (monitorId) {
    const monitor = monitors.find((monitor) => monitor.id === monitorId)
    if (!monitor || !state) {
      return <Text fw={600}>{t('Monitor not found', { id: monitorId })}</Text>
    }
    return (
      <div style={{ maxWidth: '810px', padding: '16px' }}>
        <MonitorDetail monitor={monitor} state={state} />
      </div>
    )
  }

  return (
    <>
      <Head>
        <title>{pageConfig.title}</title>
        <link rel="icon" href={pageConfig.favicon ?? '/favicon.png'} />
      </Head>

      {/* Static ambient background layers (z-0, pointer-events: none) */}
      <div className="bg-star-dots" aria-hidden="true" />
      <div className="bg-halftone-stars" aria-hidden="true" />
      <img src="/flower-halftone.webp" alt="" className="bg-sakura-flower" aria-hidden="true" />

      <div className={`app-shell ${archivo.variable} ${jetbrainsMono.variable}`}>
        <Header />

        <main style={{ flex: 1 }}>
          {state.lastUpdate === 0 ? (
            <Center mt="xl">
              <Text className="font-mono" size="sm" c="dimmed">
                {t('Monitor State not defined')}
              </Text>
            </Center>
          ) : (
            <>
              <OverallStatus state={state} monitors={monitors} maintenances={maintenances} />
              <MonitorList monitors={monitors} state={state} />
            </>
          )}
        </main>

        <Footer />
      </div>
    </>
  )
}

export async function getServerSideProps() {
  const { workerConfig } = await import('@/uptime.config')
  // Read state as string from storage, to avoid hitting server-side cpu time limit
  const compactedStateStr = await getFromStore(process.env as any, 'state')

  // Only present these values to client
  const monitors = workerConfig.monitors.map((monitor) => {
    return {
      id: monitor.id,
      name: monitor.name,
      // @ts-ignore
      tooltip: monitor?.tooltip,
      // @ts-ignore
      statusPageLink: monitor?.statusPageLink,
      // @ts-ignore
      hideLatencyChart: monitor?.hideLatencyChart,
    }
  })

  return { props: { compactedStateStr, monitors } }
}
