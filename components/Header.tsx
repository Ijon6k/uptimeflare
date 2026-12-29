import { Group, Image } from '@mantine/core'
import Link from 'next/link'
import classes from '@/styles/Header.module.css'
import { pageConfig } from '@/uptime.config'
import { PageConfigLink } from '@/types/config'
import { useTranslation } from 'react-i18next'

export default function Header({ style }: { style?: React.CSSProperties }) {
  const { t } = useTranslation('common')
  const linkToElement = (link: PageConfigLink, i: number) => {
    return (
      <a
        key={i}
        href={link.link}
        target={link.link.startsWith('/') ? undefined : '_blank'}
        rel={link.link.startsWith('/') ? undefined : 'noopener noreferrer'}
        className={classes.link}
        data-active={link.highlight}
      >
        {link.label}
      </a>
    )
  }

  const links = [{ label: t('Incidents'), link: '/incidents' }, ...(pageConfig.links || [])]

  return (
    <header className={classes.header} style={style}>
      <div className={`dashboard-container ${classes.inner}`}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center' }}>
          <Image
            src={pageConfig.logo ?? '/logo.svg'}
            h={44}
            w={{ base: 130, sm: 168 }}
            fit="contain"
            alt="UptimeFlare"
          />
        </Link>

        <Group gap={6} visibleFrom="sm">
          {links?.map(linkToElement)}
        </Group>

        <Group gap={6} hiddenFrom="sm">
          {links?.filter((link) => link.highlight || link.link.startsWith('/')).map(linkToElement)}
        </Group>
      </div>
    </header>
  )
}
