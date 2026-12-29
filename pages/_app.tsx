import '@mantine/core/styles.css'
import '@/styles/globals.css'
import type { AppProps } from 'next/app'
import { MantineProvider, createTheme } from '@mantine/core'
import NoSsr from '@/components/NoSsr'
import '@/util/i18n'

const theme = createTheme({
  primaryColor: 'violet',
  fontFamily: '"Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  fontFamilyMonospace: '"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
  headings: {
    fontFamily: '"Archivo", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    fontWeight: '600',
  },
  defaultRadius: 'xs',
  radius: {
    xs: '2px',
    sm: '4px',
    md: '4px',
    lg: '4px',
    xl: '4px',
  },
})

export default function App({ Component, pageProps }: AppProps) {
  return (
    <NoSsr>
      <MantineProvider forceColorScheme="dark" theme={theme}>
        <Component {...pageProps} />
      </MantineProvider>
    </NoSsr>
  )
}
