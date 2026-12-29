import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  TimeScale,
  Filler,
} from 'chart.js'
import 'chartjs-adapter-moment'
import { MonitorState, MonitorTarget } from '@/types/config'
import { codeToCountry } from '@/util/iata'
import { useTranslation } from 'react-i18next'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  ChartTooltip,
  Legend,
  TimeScale,
  Filler
)

export default function DetailChart({
  monitor,
  state,
}: {
  monitor: MonitorTarget
  state: MonitorState
}) {
  const { t } = useTranslation('common')
  const latencyData = state.latency[monitor.id].map((point) => ({
    x: point.time * 1000,
    y: point.ping,
    loc: point.loc,
  }))

  let data = {
    datasets: [
      {
        data: latencyData,
        borderColor: '#c4b5fd',
        borderWidth: 1.5,
        fill: true,
        backgroundColor: (context: any) => {
          const { ctx, chartArea } = context.chart
          if (!chartArea) return 'rgba(196, 181, 253, 0.14)'
          const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom)
          gradient.addColorStop(0, 'rgba(196, 181, 253, 0.20)')
          gradient.addColorStop(1, 'rgba(196, 181, 253, 0.0)')
          return gradient
        },
        radius: 0,
        pointHoverRadius: 3,
        pointHoverBackgroundColor: '#ffc2ea',
        cubicInterpolationMode: 'monotone' as const,
        tension: 0.35,
      },
    ],
  }

  let options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    animation: {
      duration: 0,
    },
    plugins: {
      tooltip: {
        backgroundColor: '#13161c',
        borderColor: '#232530',
        borderWidth: 1,
        titleColor: '#7e8594',
        bodyColor: '#e6e8ec',
        titleFont: { family: '"JetBrains Mono", monospace', size: 11 },
        bodyFont: { family: '"JetBrains Mono", monospace', size: 11 },
        cornerRadius: 2,
        padding: 8,
        displayColors: false,
        callbacks: {
          label: (item: any) => {
            if (item.parsed.y) {
              return `${item.parsed.y}ms (${codeToCountry(item.raw.loc)})`
            }
          },
        },
      },
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: t('Response times'),
        align: 'start' as const,
        color: '#7e8594',
        font: {
          family: '"JetBrains Mono", monospace',
          size: 11,
          weight: 'bold' as const,
        },
        padding: { bottom: 8 },
      },
    },
    scales: {
      x: {
        type: 'time' as const,
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
        },
        border: {
          color: '#232530',
        },
        ticks: {
          color: '#7e8594',
          source: 'auto' as const,
          maxRotation: 0,
          autoSkip: true,
          font: {
            family: '"JetBrains Mono", monospace',
            size: 10,
          },
        },
      },
      y: {
        grid: {
          color: 'rgba(255, 255, 255, 0.06)',
        },
        border: {
          color: '#232530',
        },
        ticks: {
          color: '#7e8594',
          font: {
            family: '"JetBrains Mono", monospace',
            size: 10,
          },
        },
      },
    },
  }

  return (
    <div className="chart-wrap">
      <Line options={options} data={data} />
    </div>
  )
}
