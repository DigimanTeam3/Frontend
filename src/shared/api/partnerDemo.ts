// Guest view of the partner web (S22 「ゲストで見る」): a sample organization login whose pages are
// filled with sample numbers kept in the app, so they open without a server.

/** Token of the guest view. It never leaves the browser. */
export const PARTNER_DEMO_TOKEN = 'partner-demo'

export function isPartnerDemo(token: string | null) {
  return token === PARTNER_DEMO_TOKEN
}
