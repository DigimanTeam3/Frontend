import { apiErrorCode } from '@/shared/api/errors'
import { ja } from '@/shared/i18n/ja'
import { LockIcon } from '@/shared/ui/icons/LockIcon'
import { SearchIcon } from '@/shared/ui/icons/SearchIcon'
import { State } from '@/shared/ui/State'

export interface ReportErrorStateProps {
  error: unknown
  /** S25 shows its own copy for 403 (not an organization account). */
  forbiddenKey?: 'FORBIDDEN' | 'ORG_FORBIDDEN'
  onRetry: () => void
  /** Back to the whole period (after a 400 on the dates). */
  onResetPeriod: () => void
}

// Error block of both partner reports. 401 is left to the partner login (S22).
export function ReportErrorState({
  error,
  forbiddenKey = 'FORBIDDEN',
  onRetry,
  onResetPeriod,
}: ReportErrorStateProps) {
  const copy = ja.partnerReport.errors
  const code = apiErrorCode(error)

  if (code === 'EVENT_NOT_FOUND') {
    return <State kind="error" icon={<SearchIcon />} {...copy.EVENT_NOT_FOUND} />
  }
  if (code === 'FORBIDDEN') {
    return <State kind="error" icon={<LockIcon className="size-7" />} {...copy[forbiddenKey]} />
  }
  if (code === 'INVALID_PARAMETER') {
    return (
      <State
        kind="error"
        title={copy.INVALID_PARAMETER.title}
        body={copy.INVALID_PARAMETER.body}
        action={{ label: copy.INVALID_PARAMETER.action, onClick: onResetPeriod }}
      />
    )
  }
  return <State kind="error" onRetry={onRetry} />
}
