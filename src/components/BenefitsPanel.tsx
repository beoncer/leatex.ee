import { getFiUi, isLocalizedMarket } from '@/lib/market'

interface BenefitsPanelProps {
  leftText: string
  middleText: string
  openingHours: string
  email: string
  phone: string
}

export default function BenefitsPanel({
  leftText,
  middleText,
  openingHours,
  email,
  phone,
}: BenefitsPanelProps) {
  const fi = isLocalizedMarket()
  const ui = fi ? getFiUi() : null
  const items = [
    leftText,
    middleText,
    fi ? ui!.benefits.fastDelivery : 'Kiire tarne 3–4 päeva jooksul',
    fi ? ui!.benefits.bestPrice : 'Parima hinna garantii',
  ].filter(Boolean)

  return (
    <aside className="panel-glass w-full max-w-md overflow-hidden rounded-3xl">
      <div className="border-b border-line/80 px-5 pb-4 pt-5 sm:px-6 sm:pb-5 sm:pt-6">
        <div className="flex items-center gap-3.5 sm:gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent ring-1 ring-accent/15 sm:h-14 sm:w-14"
            aria-hidden
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M3.5 12.5 5 7h14l1.5 5.5M4 17h16M7 17v2.5M17 17v2.5M5 12.5h14"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="text-[15px] font-semibold leading-snug text-ink sm:text-base">
              {fi ? ui!.benefits.title : 'Kiire ja mugav teenus'}
            </p>
            <p className="mt-1 text-sm leading-snug text-ink-soft">{openingHours}</p>
          </div>
        </div>
      </div>

      <ul className="space-y-3.5 px-5 py-4 sm:space-y-4 sm:px-6 sm:py-5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-snug text-ink-soft">
            <span
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-bold text-accent"
              aria-hidden
            >
              ✓
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="bg-ink px-5 py-4 sm:px-6 sm:py-5">
        <div className="flex flex-row flex-wrap items-center justify-center gap-x-4 gap-y-1 text-center text-[12px] font-medium leading-snug text-white/90 sm:text-[13px]">
          <a href={`tel:${phone}`} className="whitespace-nowrap hover:text-white">
            {phone}
          </a>
          <span className="text-white/30" aria-hidden>
            ·
          </span>
          <a href={`mailto:${email}`} className="whitespace-nowrap hover:text-white">
            {email}
          </a>
        </div>
      </div>
    </aside>
  )
}
