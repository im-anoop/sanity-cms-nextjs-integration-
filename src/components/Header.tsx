'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useState} from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const close = () => setOpen(false)

  const onBooks = pathname.startsWith('/books')
  const onQuotes = pathname === '/' || pathname.startsWith('/quotes')

  return (
    <header className="site-header">
      <div className="bar">
        <Link href="/" className="brand" onClick={close}>ANOOP</Link>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav ${open ? 'open' : ''}`}>
          <Link href="/" className={onQuotes ? 'active' : ''} onClick={close}>Notes 🖤</Link>
          {/* <Link href="/books" className={onBooks ? 'active' : ''} onClick={close}>Books</Link> */}
        </nav>
      </div>
    </header>
  )
}