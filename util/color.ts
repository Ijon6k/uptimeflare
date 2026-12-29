function getColor(percent: number | string, darker: boolean): string {
  percent = Number(percent)
  if (percent >= 99.9) {
    return darker ? '#10b981' : '#6ee7b7'
  } else if (percent >= 99) {
    return darker ? '#38bdf8' : '#bae6fd'
  } else if (percent >= 95) {
    return darker ? '#f59e0b' : '#fcd34d'
  } else if (Number.isNaN(percent)) {
    return 'rgba(196, 181, 253, 0.32)'
  } else {
    return darker ? '#e11d48' : '#fda4af'
  }
}

export { getColor }
