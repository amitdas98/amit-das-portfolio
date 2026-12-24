import type { TerminalStat } from '@/types'

function StatSet({ stats, hidden }: { stats: TerminalStat[]; hidden?: boolean }) {
  return (
    <div className="mqSet" aria-hidden={hidden || undefined}>
      {stats.map(stat => (
        <span key={stat.key}>
          <b>{stat.val}</b> {stat.key.replace(/-/g, ' ')}
        </span>
      ))}
    </div>
  )
}

export default function Marquee({ stats }: { stats: TerminalStat[] }) {
  return (
    <div className="mq" aria-label="Production numbers">
      <div className="mqRun">
        <StatSet stats={stats} />
        <StatSet stats={stats} hidden />
      </div>
    </div>
  )
}
