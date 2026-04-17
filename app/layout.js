import './globals.css'
import LotusNav from '../components/LotusNav'
import AmbientLayer from '../components/AmbientLayer'

export const metadata = {
  title: 'Kala-Sync — The 64-Bit Avatar',
  description: 'AI-driven Bio-Harmonic Dashboard mapping cognitive tasks to 64 Yoginis and neural states.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AmbientLayer />
        <div style={{ position:"relative", zIndex:1 }}>
          {children}
        </div>
        <LotusNav />
      </body>
    </html>
  )
}
