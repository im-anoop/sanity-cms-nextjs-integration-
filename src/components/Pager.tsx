import Link from 'next/link'
import Swipe from './Swipe'

type Props = {prev?: string | null; next?: string | null; prevLabel?: string; nextLabel?: string; mid?: string}

export default function Pager({prev, next, prevLabel = 'Previous', nextLabel = 'Next', mid}: Props) {
  return (
    <div className="pager">
      <Swipe prev={prev} next={next} />
      {prev ? <Link href={prev}>← {prevLabel}</Link> : <span className="off">← {prevLabel}</span>}
      {mid && <span className="mid">{mid}</span>}
      {next ? <Link href={next}>{nextLabel} →</Link> : <span className="off">{nextLabel} →</span>}
    </div>
  )
}