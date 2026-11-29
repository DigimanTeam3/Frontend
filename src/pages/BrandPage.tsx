import { useParams } from 'react-router'
import { isBrandNotFound, useBrandQuery } from '@/features/brand/api'
import { BrandPlate } from '@/features/brand/components/BrandPlate'
import {
  BrandEvents,
  BrandMissions,
  BrandStickers,
} from '@/features/brand/components/BrandSections'
import {
  BrandLoadError,
  BrandNotFound,
  BrandSkeleton,
} from '@/features/brand/components/BrandStates'
import { parseIdParam } from '@/shared/lib/paths'

// S21. Brand page: introduction, open brand events, brand missions and the stickers they give.
export function BrandPage() {
  const brandId = parseIdParam(useParams().brandId)
  const { data: brand, isPending, isError, error, refetch } = useBrandQuery(brandId)

  if (brandId === null || (isError && isBrandNotFound(error))) return <BrandNotFound />
  if (isError) return <BrandLoadError onRetry={() => void refetch()} />
  if (isPending) return <BrandSkeleton />

  return (
    <article className="flex flex-col gap-8">
      <BrandPlate brand={brand} />
      <BrandEvents events={brand.events} />
      <BrandMissions missions={brand.missions} stickers={brand.stickers} />
      <BrandStickers stickers={brand.stickers} />
    </article>
  )
}
