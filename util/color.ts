function getColor(percent: number | string, darker: boolean): string {
  percent = Number(percent)
  if (percent >= 99.9) {
    return darker ? '#86efac' : '#86efac'
  } else if (percent >= 99) {
    return darker ? '#c4b5fd' : '#c4b5fd'
  } else if (percent >= 95) {
    return '#fcd34d'
  } else if (Number.isNaN(percent)) {
    return '#1d2028'
  } else {
    return '#fda4af'
  }
}

export { getColor }
