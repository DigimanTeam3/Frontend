import { EventTicketSkeleton } from '@/features/events/components/ticket/EventTicket'
import { ja } from '@/shared/i18n/ja'
import { State } from '@/shared/ui/State'

export function BrandSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-6 motion-safe:animate-pulse">
      <p className="sr-only">{ja.common.loading}</p>
      <div className="flex h-[212px] flex-col gap-4 rounded-[14px] bg-paper px-5 pt-6">
        <div className="ml-auto h-3 w-20 rounded bg-line/60" />
        <div className="flex items-center gap-4">
          <div className="size-16 rounded-full bg-line/60" />
          <div className="h-7 w-40 rounded bg-line/60" />
        </div>
        <div className="h-4 w-full rounded bg-line/40" />
        <div className="h-4 w-3/4 rounded bg-line/40" />
      </div>
      <div className="h-6 w-48 rounded bg-surface-2" />
      <EventTicketSkeleton />
    </div>
  )
}

export function BrandNotFound() {
  return (
    <State
      kind="empty"
      className="my-auto"
      title={ja.brand.notFound.title}
      body={ja.brand.notFound.body}
      action={{ label: ja.notFound.backHome, to: '/' }}
    />
  )
}

export function BrandLoadError({ onRetry }: { onRetry: () => void }) {
  return <State kind="error" className="my-auto" onRetry={onRetry} />
}
