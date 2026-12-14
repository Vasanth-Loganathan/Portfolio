import { Terminal } from 'lucide-react';
import { activity, type LogLevel } from '@/lib/portfolio';
import { Panel } from './panel';

const levelColor: Record<LogLevel, string> = {
  INFO: 'text-muted-foreground',
  DEPLOY: 'text-ok',
  SHIP: 'text-ok',
  OFFER: 'text-ok font-semibold',
  PENDING: 'text-pending',
};

export default function ActivityLog() {
  return (
    <Panel
      id="activity"
      title="Activity log"
      className="flex flex-col"
      right={<Terminal className="h-3.5 w-3.5 text-dim" aria-hidden="true" />}
    >
      <div className="flex-1 rounded-b-lg bg-background px-4 py-4 font-mono text-[13px] leading-6">
        <p className="text-dim">$ tail -f vasanth.log</p>
        {activity.map(({ when, level, msg }, i) => (
          <p
            key={msg}
            className="reveal grid grid-cols-[60px_64px_1fr] gap-x-2 py-0.5 sm:grid-cols-[76px_76px_1fr]"
            style={{ '--d': `${300 + i * 200}ms` } as React.CSSProperties}
          >
            <span className="text-dim">{when}</span>
            <span className={levelColor[level]}>{level}</span>
            <span>{msg}</span>
          </p>
        ))}
        <p className="reveal" style={{ '--d': `${300 + activity.length * 200}ms` } as React.CSSProperties}>
          <span className="caret" aria-hidden="true" />
        </p>
      </div>
    </Panel>
  );
}
