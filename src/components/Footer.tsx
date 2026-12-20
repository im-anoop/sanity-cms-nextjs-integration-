import Link from 'next/link'

const INSTAGRAM_URL = 'https://www.instagram.com/the.black_shirt.guy'
const TWITTER_URL = 'https://x.com/heyyanoop'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="foot">
        <div
          className="foot-left"
          style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '0.75rem', minWidth: 0}}
        >
          <span style={{whiteSpace: 'nowrap', fontSize: '0.8rem'}}>
            © {new Date().getFullYear()} Anoop Kumar
          </span>
          <span className="social" style={{display: 'inline-flex', alignItems: 'center', gap: '0.75rem'}}>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href={TWITTER_URL} target="_blank" rel="noopener noreferrer" aria-label="Twitter (X)">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </span>
        </div>
        <nav>
          <Link href="/">Notes 🖤</Link>
          {/* <Link href="/books">Books</Link> */}
        </nav>
      </div>
    </footer>
  )
}