import { ja } from '@/shared/i18n/ja'
import { paths } from '@/shared/lib/paths'
import { State } from '@/shared/ui/State'

const t = ja.partner.notFound

// Unknown /partner/* address. Stays inside the partner frame instead of the app's 404.
export function PartnerNotFound() {
  return (
    <State
      kind="empty"
      title={t.title}
      body={t.body}
      action={{ label: t.back, to: paths.partnerHome() }}
      className="my-auto"
    />
  )
}
