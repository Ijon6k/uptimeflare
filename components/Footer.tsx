import { pageConfig } from '@/uptime.config'

export default function Footer() {
  const defaultFooter =
    'Open-source monitoring and status page powered by <a href="https://github.com/lyc8503/UptimeFlare" target="_blank" rel="noopener noreferrer">UptimeFlare</a>, made with ❤ by <a href="https://github.com/lyc8503" target="_blank" rel="noopener noreferrer">lyc8503</a>.'

  return (
    <footer className="minimal-footer">
      <div className="minimal-footer-inner">
        <span>ijon6k // status</span>
        <span dangerouslySetInnerHTML={{ __html: pageConfig.customFooter ?? defaultFooter }} />
      </div>
    </footer>
  )
}
