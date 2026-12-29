function getColor(percent: number | string, darker: boolean): string {
  percent = Number(percent)
  if (percent >= 99.9) {
    return darker ? '#059669' : '#34d399'
  } else if (percent >= 99) {
    return darker ? '#0284c7' : '#7dd3fc'
  } else if (percent >= 95) {
    return darker ? '#d97706' : '#fcd34d'
  } else if (Number.isNaN(percent)) {
    return '#ede7f6'
  } else {
    return darker ? '#e11d48' : '#fda4af'
  }
}

export { getColor }
