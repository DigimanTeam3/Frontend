import { Link } from 'react-router'
import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { ChevronRightIcon } from '@/shared/ui/icons/ChevronRightIcon'

// Small link from an event detail (S05) to the page of the brand that runs it (S21).
export function BrandLink({ brandId }: { brandId: number }) {
  return (
    <Link
      to={paths.brand(brandId)}
      className="flex w-fit items-center gap-0.5 rounded-full border border-gate/60 bg-gate-soft py-1 pr-2 pl-3 text-[13px]/[1.6] font-bold text-gate-ink transition-colors duration-150 ease-out active:bg-gate/30"
    >
      {ja.brand.fromEvent}
      <span className="flex size-4 items-center justify-center">
        <ChevronRightIcon />
      </span>
    </Link>
  )
}
