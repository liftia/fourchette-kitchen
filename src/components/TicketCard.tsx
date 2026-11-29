import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { Ticket } from '../contract.ts'
import { quantity } from '../lib/format.ts'

type Props = {
  ticket: Ticket
  busy: boolean
  onAdvance: () => void
}

export function TicketCard({ ticket, busy, onAdvance }: Props) {
  return (
    <Card className="slip rounded-t-none pt-5">
      <CardHeader>
        <CardTitle className="border-card-foreground flex items-center justify-between gap-2 border-b-[3px] pb-2.5">
          <span className="font-mono text-4xl leading-none font-bold tracking-tight">n° {ticket.number}</span>
          <Badge
            variant="outline"
            className="border-card-foreground text-card-foreground font-heading h-auto rounded-none border-[3px] px-2.5 py-1 text-[22px] leading-none font-extrabold"
          >
            Table {ticket.table}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <ul className="flex flex-col gap-3">
          {ticket.lines.map((line) => (
            <li key={line.id}>
              <p className="text-xl font-bold text-pretty">{quantity(line.quantity, line.dish)}</p>
              {line.note !== null && <p className="bg-accent mt-1.5 ml-3.5 w-fit px-2 py-px text-xl font-bold">{line.note}</p>}
            </li>
          ))}
        </ul>
        <Button
          size="xl"
          className="self-end"
          aria-label={`Faire avancer le ticket n° ${ticket.number}`}
          disabled={busy}
          onClick={onAdvance}
        >
          →
        </Button>
      </CardContent>
    </Card>
  )
}
