import { PaperGrain } from '@/features/events/components/ticket/ticketParts'
import { initialOf, safeImageUrl } from '@/features/brand/lib/brandText'
import { ja } from '@/shared/i18n/ja'
import type { BrandDetail } from '@/shared/types/brand'

// Brand introduction printed like a ticket plate (切符 tone): logo, name, number, description.
export function BrandPlate({ brand }: { brand: BrandDetail }) {
  const t = ja.brand
  const name = brand.nameJa ?? brand.name
  const logoUrl = safeImageUrl(brand.logoUrl)
  const descriptionIsOriginal = brand.descriptionJa === null

  return (
    <header className="relative overflow-hidden rounded-[14px] bg-paper shadow-[0_2px_10px_rgba(26,29,38,0.08)]">
      <PaperGrain />
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-gate" />
      <div className="relative flex flex-col gap-4 px-5 pt-6 pb-5">
        {/* C11: the 「PR」 SponsoredLabel goes at the start of this row. */}
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="ml-auto font-mono text-[9px]/[1.4] tracking-[0.14em] text-ink-muted"
          >
            {t.code(String(brand.id).padStart(3, '0'))}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-surface bg-gate-soft shadow-[0_1px_4px_rgba(26,29,38,0.12)]">
            {logoUrl ? (
              <img
                src={logoUrl}
                alt={t.logoAlt(name)}
                width={64}
                height={64}
                referrerPolicy="no-referrer"
                className="size-full object-cover"
              />
            ) : (
              <span
                aria-hidden="true"
                className="font-mincho text-[28px] font-extrabold text-gate-ink"
              >
                {initialOf(name)}
              </span>
            )}
          </span>
          <div className="flex min-w-0 flex-col gap-0.5">
            <h1
              lang={brand.nameJa === null ? 'ko' : undefined}
              className="font-mincho text-[24px]/[1.3] font-extrabold break-words"
            >
              {name}
            </h1>
            {brand.nameJa !== null && (
              <p lang="ko" className="truncate text-[13px]/[1.6] text-ink-muted">
                {brand.name}
              </p>
            )}
          </div>
        </div>

        <hr className="border-0 border-t border-dashed border-ink-muted/40" />

        <p
          lang={descriptionIsOriginal ? 'ko' : undefined}
          className="text-[15px]/[1.65] whitespace-pre-line"
        >
          {brand.descriptionJa ?? brand.description}
        </p>
        {descriptionIsOriginal && (
          <p className="-mt-2 text-xs/normal text-ink-muted">{ja.common.noTranslation}</p>
        )}
      </div>
    </header>
  )
}
