// All UI text (Japanese). Rules and checklist: docs/copy.md.
// - One section per screen or feature (camelCase, e.g. eventDetail). Do not edit other screens' sections.
// - `common`: words two or more screens use. `format`: pieces for src/shared/i18n/format.ts.
// - Text with numbers or names is a function, e.g. `loggedInAs: (name: string) => ...`.
//   Do not join pieces of copy in components.
export const ja = {
  common: {
    loading: '読み込み中…',
    error: 'エラーが発生しました。もう一度お試しください。',
    comingSoon: '準備中です。',
    // Network failure (no answer from the server).
    offline: '通信できませんでした。接続を確認して、もう一度お試しください。',
    retry: 'もう一度試す',
    free: '無料',
    // Original (Korean) text shown as is, with lang="ko".
    noTranslation: '日本語訳なし',
    autoTranslated: '自動翻訳',
    showOriginal: '原文を見る',
    showJapanese: '日本語で見る',
  },
  // Date, time and count pieces. Use the helpers in src/shared/i18n/format.ts, not these directly.
  format: {
    monthDay: (month: number, day: number) => `${month}月${day}日`,
    yearMonthDay: (year: number, month: number, day: number) => `${year}年${month}月${day}日`,
    weekday: (weekday: string) => `（${weekday}）`,
    rangeSeparator: '〜',
    count: (count: string) => `${count}件`,
    people: (count: string) => `${count}人`,
  },
  // Screen names by screen ID (S01–S18).
  screens: {
    S01: 'ログイン',
    S02: 'ホーム',
    S03: '検索・絞り込み',
    S04: '3Dマップ',
    S05: 'イベント詳細',
    S06: '同行者を探す',
    S07: '同行募集の登録',
    S08: '申し込み・マッチング',
    S09: '位置認証',
    S10: '参加バッジ',
    S11: 'ミッション一覧',
    S12: 'ミッション提出',
    S13: '完了バッジとカード作成',
    S14: 'カード詳細',
    S15: 'マイページ',
    S16: 'AI窓口',
    S17: '予約券',
    S18: 'お知らせのイベント',
  },
  login: {
    // Sample ticket on the hero card (the Hangul line shows "the original becomes readable").
    sampleTitle: 'ソウル光の提灯祭り',
    sampleOriginal: '서울빛초롱축제',
    samplePrice: '¥0',
    sampleFree: 'FREE',
    headline: 'ソウルの無料イベントを、\n友だちと切符にしよう。',
    lead: 'ハングルの情報も日本語で。行って、改札して、思い出をカードに残せます。',
    lineButton: 'LINEでログイン',
    guestButton: 'ゲストで試す',
    browse: 'ログインせずに見てみる',
    terms: 'ログインすると利用規約とプライバシーポリシーに同意したことになります。',
    processing: 'ログイン中…',
    cancelled: 'ログインをキャンセルしました。',
    failed: 'ログインに失敗しました。もう一度お試しください。',
    lineUnavailable: 'いまはLINEでログインできません。「ゲストで試す」からお試しください。',
    guestFailed: 'ゲストログインに失敗しました。しばらくしてからもう一度お試しください。',
    network: '通信できませんでした。接続を確認して、もう一度お試しください。',
    expired: 'ログインの有効期限が切れました。もう一度ログインしてください。',
    loggedOut: 'ログアウトしました。',
    loggedInAs: (name: string) => `${name}さんとしてログイン中です`,
    goHome: 'ホームへ',
    logout: 'ログアウト',
  },
  // Bottom tab bar. `code` is the small printed label above the name (decoration, like on a ticket).
  nav: {
    label: 'メインメニュー',
    home: { name: 'ホーム' },
    map: { name: 'マップ' },
    wallet: { name: '切符入れ' },
  },
  topBar: {
    back: '戻る',
    close: '閉じる',
  },
  // S02 home
  home: {
    place: 'SEOUL',
    greeting: 'ソウルで、どこ行こう？',
    title: '今日、行ける切符',
    search: 'イベント名・場所で探す',
    askAi: 'AIに聞く',
    categories: 'カテゴリ',
    all: 'すべて',
    // Tab and ticket label for pop-up stores (the API sends them as exhibitions).
    popup: 'ポップアップ',
    empty: 'いま行けるイベントはありません。',
    emptyCategory: 'この種類のイベントはいまありません。',
    showAll: 'すべてのイベントを見る',
    retry: 'もう一度試す',
    loadMoreError: '続きを読み込めませんでした。',
  },
  // Event ticket card (S02 home). English codes are printed decoration, hidden from screen readers.
  ticket: {
    // Chip on a ticket of an event I joined: how far I am with it.
    visit: { joined: '参加予定', verified: '改札済み', completed: '完走' },
    categoryCode: {
      festival: 'FESTIVAL',
      exhibition: 'EXHIBIT',
      performance: 'STAGE',
      popup: 'POPUP',
    },
    date: 'DATE',
    venue: 'VENUE',
    fare: 'FARE',
    fareFree: '¥0',
    farePaid: '有料',
    freeStamp: '無料',
    freeStampCode: 'FREE',
    organizer: 'HOST',
    // Read out in place of the printed code.
    organizerLabel: (name: string) => `主催：${name}`,
    admit: 'ADMIT',
    one: 'ONE',
    gate: 'GATE',
    originalTitle: '原題',
    noTranslation: '日本語訳なし',
    companions: (count: number) => `同行 ${count}`,
    companionsLabel: (count: number) => `同行募集 ${count}件`,
  },
  // S03 search and filter
  search: {
    inputLabel: 'イベントを検索',
    placeholder: 'イベント名・場所',
    clear: '検索語を消す',
    filter: '絞り込み',
    filterActive: (count: number) => `絞り込み（${count}件選択中）`,
    resultTitle: (keyword: string) => (keyword ? `「${keyword}」のイベント` : 'イベント'),
    resultCount: (count: number) => `${count}件`,
    sortLabel: '並び順',
    sort: { date: '開催日が近い順', distance: '近い順' },
    locating: '現在地を確認しています…',
    locationUnavailable: '位置情報が使えないため、開催日が近い順で表示しています。',
    removeCondition: (label: string) => `「${label}」を外す`,
    category: 'カテゴリ',
    date: '日付',
    area: '地域',
    all: 'すべて',
    dates: { today: '今日', weekend: '今週末', month: '今月', pick: '日付を選ぶ' },
    pickDateLabel: '日付',
    areas: {
      'jongno-jung': '鍾路・中区',
      'mapo-seodaemun': '麻浦・西大門',
      'yongsan-yeouido': '龍山・汝矣島',
      'gangnam-songpa': '江南・松坡',
    },
    reset: 'リセット',
    showResults: (count: number | null) =>
      count === null ? 'イベントを見る' : `${count}件のイベントを見る`,
    close: '閉じる',
    empty: '条件に合うイベントが見つかりませんでした。',
    emptyHint: 'キーワードを変えるか、絞り込みを外してみてください。',
    resetAll: '条件をリセット',
    retry: 'もう一度試す',
    loadMoreError: '続きを読み込めませんでした。',
    distance: (meters: number) =>
      meters < 1000 ? `${meters}m` : `${(meters / 1000).toFixed(1)}km`,
    selectedMark: '✓',
    metaSeparator: ' · ',
  },
  eventCategory: {
    festival: '祭り',
    exhibition: '展示',
    performance: '公演',
  },
  eventDetail: {
    // Box under the info ticket: what the missions of this event ask for.
    missionPreview: {
      title: (count: number) => `改札後のミッション（${count}つ）`,
      photo: (count: number) => `写真 ${count}`,
      text: (count: number) => `ひとこと ${count}`,
      body: '写真はアルバムからも選べます。すべて終えると、ポラロイド風の思い出カードができます。',
    },
    back: '戻る',
    share: '共有',
    linkCopied: 'リンクをコピーしました。',
    bookmark: 'ブックマーク',
    bookmarkFailed: 'ブックマークできませんでした',
    unbookmarkFailed: 'ブックマークを外せませんでした',
    status: {
      upcoming: '開催前',
      ongoing: '開催中',
      ended: '終了',
    },
    free: '無料',
    autoTranslated: '自動翻訳',
    showOriginal: '原文を見る',
    showJapanese: '日本語で見る',
    noTranslation: '日本語訳なし',
    dateTime: '日時',
    place: '場所',
    openMap: '地図で見る',
    fee: '料金',
    noReservation: '予約不要・どなたでも',
    reservationRequired: '事前予約が必要です',
    organizer: '主催',
    howToJoin: '参加方法',
    howToJoinDefault: 'そのまま会場へ',
    missionHint: '改札するとミッションが開きます。',
    openMissions: 'ミッションを見る',
    about: 'どんなイベント？',
    companions: '一緒に行く人を探す',
    // Heading of the posts shown under the title when the event has some.
    companionsOpen: '一緒に行く人を募集中',
    companionCount: (count: number) => `${count}件`,
    noCompanions: 'まだ募集はありません。最初の募集を書いてみませんか？',
    // Line above the bottom buttons, by event status (src/shared/lib/eventText.ts).
    checkInHint: {
      upcoming: '開催日になると改札できます。',
      ongoing: '会場に着いたら改札できます。',
      ended: 'このイベントは終了しました。',
    },
    writeRecruit: '募集を書く',
    checkIn: '改札する',
    // The gate button when it cannot be pressed.
    checkInClosed: {
      upcoming: '開催前',
      ended: '終了',
    },
    notFound: 'イベントが見つかりません',
    notFoundHint: '終了したか、URLが間違っている可能性があります。',
  },
  map: {
    title: '近くのイベント',
    unsupported: 'この端末では地図を表示できません（WebGL 非対応）。',
    directions: 'Google マップで経路を見る',
    loading: '地図を読み込み中…',
    loadFailed: '地図を読み込めませんでした。通信状況を確認してください。',
    retry: 'もう一度試す',
    // MapLibre's built-in control labels and gesture hints (passed as the map locale).
    controls: {
      mapTitle: '地図',
      markerTitle: '地図のマーカー',
      popupClose: '閉じる',
      zoomIn: '拡大',
      zoomOut: '縮小',
      resetBearing: 'ドラッグで回転、タップで北向きに戻す',
      toggleAttribution: '出典の表示を切り替える',
      mapFeedback: '地図の誤りを報告',
      logoTitle: 'MapLibre ロゴ',
      findMyLocation: '現在地を表示',
      locationNotAvailable: '現在地を取得できません',
      ctrlScrollHelp: 'Ctrl キーを押しながらスクロールすると、地図を拡大・縮小できます。',
      cmdScrollHelp: '⌘ キーを押しながらスクロールすると、地図を拡大・縮小できます。',
      twoFingerHelp: '2本の指で地図を動かせます。',
    },
    // S04
    unsupportedList: 'この端末では地図を表示できないため、一覧で表示しています。',
    searchPlaceholder: 'イベント名・場所で探す',
    filterLabel: '種類で絞り込む',
    all: 'すべて',
    flyingTo: 'TO ▸',
    toggle3d: '3D表示',
    overview: 'すべてのイベントを見る',
    locate: '現在地',
    youAreHere: '現在地',
    locationDenied: '位置情報が許可されていません。端末の設定から許可してください。',
    locationUnavailable: '現在地を取得できませんでした。もう一度お試しください。',
    locationOutside: '現在地がソウルの外のため、地図には表示できません。',
    eventsLoading: 'イベントを読み込み中…',
    eventsError: 'イベントを読み込めませんでした。',
    eventsEmpty: '表示できるイベントがありません。',
    filterEmpty: 'この種類のイベントはありません。',
    carouselLabel: 'イベントの切符',
    ticketPosition: (index: number, total: number) => `${index} / ${total}`,
    original: '原題',
    route: '経路',
    mode3d: '3D',
    mode2d: '2D',
    // Small printed codes on the ticket (decoration, like on a real ticket)
    categoryCode: {
      festival: 'FESTIVAL',
      exhibition: 'EXHIBIT',
      performance: 'STAGE',
      popup: 'POPUP',
    },
    ticketNo: 'No.',
    dateCode: 'DATE',
    venueCode: 'VENUE',
    routeCode: 'ROUTE',
    freeCode: 'FREE',
  },
  companion: {
    listTitle: '同行募集',
    filterOpen: '募集中のみ',
    filterAll: 'すべて',
    status: { OPEN: '募集中', FULL: '満席', CLOSED: '締切' },
    mine: '自分の募集',
    requestStatus: { PENDING: '申込中', ACCEPTED: '参加確定', REJECTED: '見送り' },
    meetSuffix: '集合',
    meetAt: (month: string, day: string, weekday: string, time: string) =>
      `${month}/${day}（${weekday}）${time}`,
    members: (count: number, capacity: number) => `${count}/${capacity}人`,
    emptyOpen: 'いま募集中の同行はありません。',
    emptyAll: 'まだ同行募集がありません。',
    emptyHint: '最初の募集を出してみませんか？',
    create: '募集する',
    viewMine: '自分の募集を見る',
    eventNotFound: 'イベントが見つかりません。',
    retry: 'もう一度試す',
  },
  // S16 AI concierge. The counter clerk is the station dog 「ディグ」.
  concierge: {
    topBarTitle: 'AI窓口 · CONCIERGE',
    sign: 'ご案内窓口',
    signCode: 'INFORMATION',
    clerk: '駅員のディグ',
    lead: '行きたい気分を、日本語でそのまま話してください。ソウルの無料イベントを切符にしてお渡しします。',
    status: {
      idle: { code: 'OPEN', text: 'ご用件をどうぞ' },
      listening: { code: 'LISTENING', text: '聞いています' },
      thinking: { code: 'SEARCHING', text: '切符を探しています' },
      speaking: { code: 'ISSUED', text: 'ご案内します' },
      clarify: { code: 'QUESTION', text: 'ひとつ確認させてください' },
      notFound: { code: 'NO MATCH', text: '見つかりませんでした' },
    },
    startersLabel: 'たとえば、こう聞けます',
    starters: [
      '今週末、一人でも行けるイベントある？',
      '今夜行ける無料イベントは？',
      '雨でも楽しめるものを教えて',
    ],
    request: { code: 'REQUEST', label: '申込', voice: '音声' },
    reply: {
      code: 'COUNTER',
      label: '窓口',
      speak: '読み上げる',
      stopSpeaking: '読み上げを止める',
      conditions: 'ご案内条件',
      issued: (count: number) => `切符 ${count}枚を発券しました`,
      suggestionsLabel: '続けて聞く',
    },
    thinking: '発券中',
    conditions: {
      alone: '一人で',
      group: '誰かと',
      category: { festival: '祭り', exhibition: '展示', performance: '公演' },
    },
    ticket: {
      category: {
        festival: { ja: '祭り', code: 'FESTIVAL' },
        exhibition: { ja: '展示', code: 'EXHIBIT' },
        performance: { ja: '公演', code: 'STAGE' },
      },
      otherCategory: { ja: 'イベント', code: 'EVENT' },
      admit: 'ADMIT',
      admitCount: 'ONE',
      original: '原題',
      noTranslation: '日本語訳なし',
      date: 'DATE',
      venue: 'VENUE',
      fare: 'FARE',
      free: '無料',
      freeCode: 'FREE',
      paid: '有料',
      reason: 'おすすめ理由',
      detail: '詳細を見る',
      map: '地図で見る',
      companions: (count: number) => `同行者を探す（${count}件）`,
    },
    reservation: {
      code: 'RESERVATION',
      title: '予約券',
      body: '条件に合うイベントが出たら、LINEでお知らせします。',
      cta: 'この条件で予約券をつくる',
      saved: 'この条件の予約券はつくってあります。',
      open: '予約券を見る',
    },
    // Voice counter (default view): ディグ talks in a casual voice, notices stay polite.
    voice: {
      sign: '窓口',
      signCode: 'MADOGUCHI',
      toChat: '文字で',
      toChatLabel: '文字で話す（チャットに切り替える）',
      toVoice: '声で',
      toVoiceLabel: '声で話す（音声の窓口に切り替える）',
      digu: 'ディグ',
      you: 'あなた',
      speaking: '話しています',
      reading: (index: number, total: number) => `${index}/${total} を読んでいます`,
      hearing: '聞き取り中…',
      quote: (text: string) => `「${text}」`,
      greeting: 'ワン！いらっしゃい。\nどんな一日にしたい？',
      starters: ['週末に一人で展示', '今夜、無料で'],
      thinking: [
        'くんくん… においで探してるよ',
        'もうすぐ見つかりそう…',
        'あとちょっと、待っててね',
      ],
      found: (count: number) => `見つけた！ ${count}枚くわえてきたよ`,
      resume: 'おかえり！ さっきの条件で予約券をつくるね',
      hint: {
        ready: '押して話す',
        listening: '聞いてるよ… 話し終わったら、もう一度押してね',
        thinking: 'ディグがくんくん探しています',
        clarify: '話しても、えらんでもOK',
        clarifySpeak: '話して答えてね',
      },
      mic: {
        start: '話しかける',
        stop: '話し終わった',
        noMic: '文字で話す',
      },
      ticketsLabel: (count: number) => `切符 ${count}枚`,
      mapAll: '地図で探す',
      more: '他の切符も',
      moreQuestion: '他のイベントも教えて',
      reservation: {
        title: '予約券',
        code: 'RESERVATION',
        noConditions: '条件なし',
        notify: 'LINEで通知',
        cta: '新しいイベントが出たら知らせて',
        login: 'ログインして予約券をつくる',
        saving: '予約券をつくっています…',
        saved: '予約券をつくりました。新しいイベントが出たらLINEでお知らせします。',
        open: '予約券を見る',
        failed: '予約券をつくれませんでした。もう一度お試しください。',
        retry: 'もう一度試す',
      },
    },
    composer: {
      label: '質問',
      placeholder: '日本語で質問してください',
      send: '送る',
      mic: '話して質問する',
      stop: '録音を止めて送る',
      recording: '聞いています',
      maxLength: (count: number, max: number) => `${count}/${max}`,
    },
    errors: {
      invalid: 'メッセージを確認してください。',
      retryIn: (seconds: number) => `${seconds}秒後に送れます`,
      rateLimited: (seconds: number | null) =>
        seconds
          ? `混み合っています。${seconds}秒後にもう一度どうぞ。`
          : '混み合っています。少し待ってからもう一度どうぞ。',
      unavailable: 'ただいま窓口はお休み中です。',
      failed: 'うまく届きませんでした。',
      notRecognized: '聞き取れませんでした。もう一度話すか、文字で入力してください。',
      audio: '録音を読み取れませんでした。文字で入力してください。',
      micDenied: 'マイクが使えません。文字で入力してください。',
      micUnavailable: 'マイクを使えませんでした。もう一度試すか、文字で入力してください。',
      retry: 'もう一度送る',
      search: '検索で探す',
    },
  },
  companionNew: {
    title: '同行を募集する',
    eventLabel: 'このイベントの募集',
    date: '日付',
    time: '集合時間',
    timePlaceholder: '選択',
    place: '集合場所',
    placeNote: 'イベント会場で集合します。',
    capacity: '募集人数（自分を含む）',
    capacityDecrease: '人数を減らす',
    capacityIncrease: '人数を増やす',
    people: (count: number) => `${count}人`,
    intro: 'ひとこと',
    introPlaceholder: '例）初めてのソウルです。一緒にランタンを見ましょう！',
    introCount: (count: number, max: number) => `${count}/${max}`,
    safetyTitle: '安心して会うために',
    safetyBody:
      '初めて会う人とは、人の多い公共の場所で会いましょう。電話番号やSNSのIDは書かないでください。',
    submit: '募集を投稿する',
    submitting: '投稿中…',
    alreadyPosted: 'このイベントには募集中の投稿があります。',
    eventEnded: 'このイベントは終了しました。',
    errors: {
      dateRequired: '日付を選んでください。',
      dateOutOfRange: 'イベント期間中の日付を選んでください。',
      timeRequired: '集合時間を選んでください。',
      timePast: '過去の時刻は選べません。',
      timeAfterEnd: 'イベント終了後の時刻は選べません。',
      capacity: '人数は2〜4人で選んでください。',
      introRequired: 'ひとことを入力してください。',
      introTooLong: (max: number) => `${max}文字以内で入力してください。`,
      contactInfo: 'URLや電話番号は書けません。',
    },
  },
  companionDetail: {
    title: '募集の詳細',
    notFound: '募集が見つかりません。',
    ticketLabel: '同行切符',
    ticketNo: (id: number) => `No.${String(id).padStart(4, '0')}`,
    meet: '集合',
    place: '集合場所',
    seats: '座席',
    seatsHint: '席は募集人数分です。名前の入った席は、参加が決まった人です。',
    seatEmpty: '空席',
    you: 'あなた',
    members: (count: number, capacity: number) => `参加予定 ${count}/${capacity}人`,
    eventLabel: 'この募集のイベント',
    join: '一緒に行く',
    joining: '申し込み中…',
    cancel: '申し込みを取り消す',
    pendingNote: '申し込みました。募集者の承認を待っています。',
    acceptedNote: 'マッチング成立！当日はイベント会場で会いましょう。',
    rejectedNote: '今回は見送りになりました。',
    fullNote: '満席です。',
    closedNote: 'この募集は締め切りました。',
    requestsTitle: '申し込み',
    requestsEmpty: 'まだ申し込みはありません。',
    ownerNote: '承認すると、相手の名前が切符の座席に印字されます。',
    accept: '承認する',
    reject: '見送る',
    requestRejected: '見送り済み',
    // Seats with a photo or a self-introduction open it under the seats.
    profileHint: '名前の入った席をタップすると、自己紹介を見られます。',
    profileOf: (name: string) => `${name}さんの自己紹介`,
    profileEmpty: '自己紹介はまだありません。',
    errors: {
      ALREADY_REQUESTED: 'すでに申し込んでいます。',
      POST_FULL: '満席になりました。',
      POST_CLOSED: 'この募集は締め切られました。',
      REQUEST_NOT_PENDING: '状態が変わりました。最新の内容を表示します。',
      REQUEST_NOT_FOUND: '状態が変わりました。最新の内容を表示します。',
    } as Partial<Record<string, string>>,
  },
  // S08 comments under a companion post.
  companionComments: {
    title: 'コメント',
    empty: 'まだコメントはありません。',
    emptyHint: '集合場所や持ち物など、気になることを聞いてみましょう。',
    loadError: 'コメントを読み込めませんでした',
    more: 'もっと見る',
    loadingMore: '読み込み中…',
    inputLabel: 'コメントを書く',
    placeholder: '質問やひとことを書く',
    length: (count: number, max: number) => `${count}/${max}`,
    tooLong: (max: number) => `${max}文字以内で入力してください。`,
    send: '送信する',
    sending: '送信中…',
    mine: 'あなた',
    delete: '削除',
    deleteLabel: '自分のコメントを削除',
    // "Edit" posts the new text and deletes the old comment (the API has no edit).
    edit: '編集',
    editLabel: '自分のコメントを編集',
    editingNow: '編集中',
    editingNote: 'コメントを編集中です。保存すると、いまの時刻で投稿し直します。',
    cancelEdit: 'やめる',
    saveEdit: '保存する',
    edited: 'コメントを編集しました。',
    editOldLeft: '新しいコメントは投稿できましたが、古いコメントを削除できませんでした。',
    confirmDelete: 'このコメントを削除しますか？',
    confirm: '削除する',
    keep: 'やめる',
    deleting: '削除中…',
    deleted: 'コメントを削除しました。',
    errors: {
      VALIDATION_ERROR: '1〜200文字で入力してください。',
      NOT_AUTHOR: '自分のコメントだけ削除できます。',
      COMMENT_NOT_FOUND: 'このコメントはすでに削除されています。',
      COMPANION_NOT_FOUND: '募集が見つかりません。',
    } as Partial<Record<string, string>>,
  },
  // S08 group chat of the author and accepted members.
  companionChat: {
    title: 'チャット',
    open: 'チャットを開く',
    ownerMatched: 'マッチング成立！メンバーとチャットで当日の待ち合わせを決めましょう。',
    entryHint: (names: string) => `${names}とのチャット`,
    nameSeparator: '、',
    memberCount: (count: string) => `メンバー ${count}`,
    intro: 'メンバーだけが見られるチャットです。会場で会う前の連絡に使ってください。',
    empty: 'まだメッセージはありません。',
    emptyHint: '最初のひとことを送ってみましょう。',
    inputLabel: 'メッセージ',
    placeholder: 'メッセージを入力',
    length: (count: number, max: number) => `${count}/${max}`,
    tooLong: (max: number) => `${max}文字以内で入力してください。`,
    send: '送信',
    sending: '送信中…',
    failed: '送信できませんでした。',
    resend: 'もう一度送る',
    discard: '取り消す',
    newMessages: '新しいメッセージ',
    reconnecting: '接続が不安定です。自動でもう一度つなぎます。',
    backToPost: '募集へ',
    notMember: {
      title: 'このチャットには参加していません',
      body: '募集者と、承認されたメンバーだけが使えます。',
    },
    notOpen: {
      title: 'チャットはまだ始まっていません',
      body: '申し込みを承認すると、メンバーとのチャットが開きます。',
    },
    notFound: '募集が見つかりません。',
  },
  notFound: {
    message: 'ページが見つかりません。',
    backHome: 'ホームに戻る',
  },
  // Shared loading / empty / error block (C9: src/shared/ui/State.tsx).
  state: {
    errorTitle: '読み込めませんでした',
    errorBody: '通信状態を確認して、もう一度お試しください。',
  },
  // Photo picker with preview and upload (C8: src/shared/ui/ImageUploader.tsx).
  imageUploader: {
    add: '写真を追加',
    remove: '写真を削除',
    previewAlt: '選んだ写真',
    uploading: '送信中…',
    // Keys are API error codes of POST /uploads/images, plus NETWORK and UNKNOWN.
    errors: {
      UNSUPPORTED_IMAGE_TYPE: 'この形式の写真は使えません。別の写真を選んでください。',
      FILE_TOO_LARGE: '写真のサイズが大きすぎます。別の写真を選んでください。',
      // An empty file.
      VALIDATION_ERROR: '写真を読み込めませんでした。もう一度選んでください。',
      NETWORK: '通信できませんでした。電波の良い場所でもう一度お試しください。',
      UNKNOWN: '写真を送れませんでした。もう一度お試しください。',
    },
  },
  // Paper ticket of an event (src/shared/ui/GateTicket.tsx), shown by S09 and S10.
  gateTicket: {
    category: {
      festival: '祭り',
      exhibition: '展示',
      performance: '公演',
      popup: 'ポップアップ',
    },
    // A category this app does not know yet.
    otherCategory: 'イベント',
    // "入場 No.0042": the entry number of this visit. The day is on the ticket as DATE, so it is
    // no longer part of the number (testers read "1129-0042" as a code they could not place).
    number: (_monthDay: string, serial: string) => `入場 No.${serial}`,
    // Under the punch hole of a ticket that went through the gate.
    punched: '改札済',
    venueLabel: 'VENUE',
    dateLabel: 'DATE',
    date: (month: string, day: string, weekday: string) => `${month}.${day} ${weekday}`,
    // The double spaces around the dot are part of the design (rendered with white-space: pre).
    stubCaption: 'ADMIT ONE  ·  改札で切り取る',
  },
  // Error block of the journey screens (S09–S13) when the event id in the URL does not exist.
  eventNotFound: {
    title: 'イベントが見つかりません',
    body: 'URLが正しいか、もう一度ご確認ください。',
    home: 'ホームへ',
  },
  // Location check-in (S09: src/features/checkin).
  checkIn: {
    title: '改札',
    intro: {
      headline: ['会場に着いたら、', '切符を改札しよう'],
      body: ['今いる場所が会場の近くか確認します。', '位置情報は改札の時だけ使い、保存しません。'],
      stepPermission: '位置情報の利用を許可する',
      stepRadius: (radiusM: number) => `会場から ${radiusM}m 以内で確認`,
      stepTear: '切符を切り取って参加バッジ獲得',
      start: '位置情報を許可して確認',
      // The box under the steps: a look at where the phone thinks I am, and the way to the venue.
      lookTitle: '改札の前に、現在地を確かめられます',
      lookStart: '現在地を確かめる',
      looking: '確認中…',
      lookResult: (distance: string, accuracyM: number) =>
        `会場まで 約${distance} ・ 精度 ±${accuracyM}m`,
      lookInside: '改札できる範囲にいます。',
      lookOutside: (radiusM: number) => `会場から ${radiusM}m 以内に入ると改札できます。`,
      lookFailed: '現在地を取得できませんでした。位置情報の設定をご確認ください。',
      venueMap: '会場への行き方',
      httpsNote: 'HTTPSで接続しているときだけ使えます。',
    },
    checking: '確認中…',
    ready: {
      chip: '改札できます',
      // The double spaces around the dot are part of the design (rendered with white-space: pre).
      reading: (distance: string, accuracyM: number) =>
        `会場まで ${distance}  ·  精度 ±${accuracyM}m`,
      pull: '半券を下に引いて改札',
      stubLabel: '半券を切り取って改札する',
    },
    // Keys are the failure reasons of src/features/checkin/failure.ts.
    failureTitle: {
      PERMISSION_DENIED: '位置情報がオフです',
      POSITION_UNAVAILABLE: '現在地を取得できません',
      LOW_ACCURACY: '位置の精度が低いです',
      OUT_OF_RANGE: '会場の範囲外です',
      EVENT_ENDED: 'イベントは終了しました',
      EVENT_NOT_STARTED: 'イベントはまだ始まっていません',
      ALREADY_VERIFIED: 'もう改札済みです',
      EVENT_LOCATION_UNAVAILABLE: 'このイベントは改札できません',
      NETWORK: '通信できませんでした',
    },
    failureBody: {
      PERMISSION_DENIED: '設定で位置情報を許可してください。',
      POSITION_UNAVAILABLE: '屋外に出て、もう一度お試しください。',
      LOW_ACCURACY: 'Wi-Fiをオンにすると精度が上がります。',
      ALREADY_VERIFIED: '参加バッジはマイページで見られます。',
      EVENT_LOCATION_UNAVAILABLE: 'このイベントは会場の位置がまだ登録されていません。',
      NETWORK: '電波の良い場所でお試しください。',
      outOfRange: (radiusM: number) => `会場の ${radiusM}m 以内で確認してください。`,
      // Two paragraphs, used when the server tells the distance and the radius.
      outOfRangeDistance: (distance: string) => `いまの場所は会場から ${distance} 離れています。`,
      // The venue name goes between the two parts as its own element, because it needs
      // lang="ko" when it is the Korean original.
      outOfRangeRetry: (radiusM: number) => ({
        beforeVenue: '',
        afterVenue: `の ${radiusM}m 以内で、もう一度お試しください。`,
      }),
      period: (start: string, end: string) => `開催期間：${start} – ${end}`,
    },
    actions: {
      retry: 'もう一度試す',
      retryCheck: 'もう一度確認',
      later: 'あとで',
      venueMap: '地図で会場を見る',
      otherEvents: 'ほかのイベント',
      missions: 'ミッションへ',
    },
  },
  // Participation badge after the ticket is torn (S10: src/features/badge).
  participationBadge: {
    title: '改札完了',
    // Two lines. The second one carries the number of missions when the event tells it
    // (`missionCount` of the event detail). An event without missions says so: most events
    // have none, and then there is nothing to open.
    body: (missionCount: number | undefined) => [
      '参加バッジを手に入れました。',
      missionCount === 0
        ? 'このイベントにミッションはありません。'
        : missionCount
          ? `ミッションが開きました（${missionCount}つ）。`
          : 'ミッションが開きました。',
    ],
    // Date, time and the venue name (a separate element, so a Korean original can be marked
    // lang="ko"). The double spaces around the dot are part of the design.
    metaBeforeVenue: (date: string, time: string) => `${date}  ${time}  ·  `,
    stampLabel: (date: string) => `参加バッジ ${date}`,
    stampCaption: 'ADMITTED',
    stampTitle: '参加',
    notVerified: {
      title: 'まだ改札していません',
      body: '会場で改札すると、参加バッジがもらえます。',
      action: '改札へ',
    },
    actions: {
      missions: 'ミッションを見る',
      later: 'あとで',
      // For an event without missions.
      backToEvent: 'イベントに戻る',
      myPage: '切符入れを見る',
    },
  },
  // Mission list (S11: src/features/mission).
  mission: {
    title: 'ミッション',
    required: '必須',
    verifiedTag: '認証済み',
    hint: '必須ミッションをすべて終えると、完走バッジと思い出カードができます。',
    hintDone: '必須ミッションをすべて終えました。完走バッジと思い出カードができました。',
    count: (done: number, total: number) => `${done}/${total}`,
    progressLabel: (done: number, total: number) => `必須ミッション ${total}件中 ${done}件完了`,
    status: {
      locked: '改札後に開きます',
      todo: '未完了',
      todoOptional: '未完了 · 任意',
      done: '完了',
      doneOptional: '完了 · 任意',
    },
    notVerified: {
      body: '改札すると、ミッションに挑戦できます。',
      action: '改札へ',
    },
    empty: {
      title: 'ミッションはまだありません',
      body: 'このイベントにはミッションがありません。',
      action: 'イベントの詳細へ',
    },
    viewCard: '思い出カードを見る',
    // Button under the list: opens the first mission I have not done.
    nextMission: '次のミッションへ',
    // Link under the list: back to the event list (this screen has no tab bar).
    otherEvents: 'ほかのイベントを見る',
    // What a mission asks for, shown after its status in the row: "未完了 · 写真".
    kind: { photo: '写真', text: 'ひとこと' },
    statusWithKind: (status: string, kind: string) => `${status} · ${kind}`,
    submittedToast: 'ミッションを提出しました。',
  },
  // Mission submission (S12: src/features/mission/MissionSubmitScreen.tsx).
  missionSubmit: {
    title: 'ミッション提出',
    // Place of the mission in the list, two digits: "MISSION 03".
    number: (position: number) => `MISSION ${String(position).padStart(2, '0')}`,
    photoLabel: '写真',
    photoHelp: '1枚 · 自動で小さくして送ります。',
    // The phone's picker offers the camera and the album: said for a phone without a camera.
    photoAlbumHelp: 'カメラが使えないときは、アルバムの写真も選べます。',
    // Above the submit button.
    finalNote: '提出すると、あとから変更できません。',
    textLabel: 'ひとこと',
    counter: (length: number, max: number) => `${length} / ${max}`,
    submit: '提出する',
    submitting: '提出中…',
    // Keys are API error codes of POST /missions/{missionId}/submissions, plus UNKNOWN
    // (network, server and every other error).
    errors: {
      NOT_VERIFIED: '改札が必要です。',
      ALREADY_SUBMITTED: 'このミッションは提出済みです。',
      IMAGE_REQUIRED: '写真を追加してください。',
      // A text that is empty or longer than 200 characters.
      VALIDATION_ERROR: 'ひとことは1〜200文字で入力してください。',
      UNKNOWN: '通信できませんでした。電波の良い場所でもう一度お試しください。',
    },
    toCheckIn: '改札へ',
    notVerified: {
      title: 'まだ改札していません',
      body: '会場で改札すると、ミッションを提出できます。',
      action: '改札へ',
    },
    notFound: {
      title: 'ミッションが見つかりません',
      body: 'ミッション一覧から選び直してください。',
      action: 'ミッション一覧へ',
    },
    // Read-only view of a mission I already submitted.
    submitted: {
      done: '完了',
      date: (date: string) => `${date}に提出`,
      photoAlt: '提出した写真',
      backToList: 'ミッション一覧へ',
    },
  },
  // Polaroid experience card (src/shared/ui/PolaroidCard.tsx), shown by S13, S14 and My Page.
  polaroidCard: {
    // "2026.11.29", from the parts of the day the card was made.
    date: (year: string, month: string, day: string) => `${year}.${month}.${day}`,
    // The venue name follows as its own element, so a Korean original can be marked lang="ko".
    metaBeforeVenue: (date: string) => `${date} ・ `,
    number: (cardId: number) => `No.${String(cardId).padStart(3, '0')}`,
  },
  // The small English lines on the two badge stickers (src/shared/ui/BadgeSticker.tsx).
  badgeStickerCaption: {
    participation: { top: 'ADMITTED', bottom: 'GATE' },
    complete: { top: '', bottom: 'COMPLETE' },
  },
  // Label on the round badge sticker (src/shared/ui/BadgeSticker.tsx).
  badgeSticker: {
    participation: '参加',
    complete: '完走',
    photo: '写真',
  },
  // Mission stickers (src/shared/ui/MissionSticker.tsx, kinds in shared/lib/missionSticker.ts).
  missionSticker: {
    // Drawn on the sticker: the word, and the small line under it.
    face: {
      photoToday: { label: '今日の一枚', caption: 'SNAP SHOT' },
      oneLine: { label: 'ひとこと感想', caption: 'MEMO' },
      favoriteWork: { label: 'お気に入り', caption: 'FAVORITE' },
      highlight: { label: 'ハイライト', caption: 'BEST' },
      photoSpot: { label: 'フォトスポット', caption: 'MY SPOT' },
      recommend: { label: 'おすすめ', caption: 'RECOMMEND' },
      newFind: { label: '新しい発見', caption: 'DISCOVERY' },
      together: { label: 'いっしょに残そう', caption: 'TOGETHER' },
      oneWord: { label: 'ひとこと', caption: 'IN A WORD' },
      newExperience: { label: '新体験', caption: 'NEW IN KOREA' },
    },
    // Under the sticker on the mission screen (S12): before and after the submission.
    toEarn: '提出でもらえる',
    earned: '手に入れた',
    // For screen readers, with the word of the sticker.
    toEarnLabel: (label: string) => `提出するとステッカー「${label}」がもらえます。`,
    earnedLabel: (label: string) => `ステッカー「${label}」を手に入れました。`,
  },
  // Completion badge and card creation (S13: src/features/card/CompleteScreen.tsx).
  complete: {
    // Screen name for screen readers in the states without the visible heading.
    screenName: 'カード生成',
    title: '完走！',
    subtitle: 'カードができました',
    // The same screen opened from the card detail, to arrange the stickers again.
    rearrangeTitle: 'はり直す',
    rearrangeSubtitle: '好きな場所にはってください',
    trayTitle: 'バッジをはる',
    trayHint: 'ドラッグして好きな場所に',
    resetStickers: '最初の位置に戻す',
    save: 'カードを保存する',
    // While the badge places are being saved on the card, and when that failed.
    saving: '保存中…',
    saveError: 'バッジの位置を保存できませんでした。もう一度お試しください。',
    badgeName: {
      participation: '参加バッジ',
      complete: '完走バッジ',
    },
    // The same labels for a mission sticker, with the word drawn on it.
    missionSticker: {
      name: (label: string) => `ステッカー「${label}」`,
      place: (label: string) => `ステッカー「${label}」をカードにはる`,
      used: (label: string) => `ステッカー「${label}」（カードにはってあります）`,
      remove: (label: string) => `ステッカー「${label}」をはがす`,
    },
    // Screen reader labels of the sticker controls: a tray badge I can put on the card, a tray
    // badge that is on the card already, and the remove button of a sticker.
    placeBadge: {
      participation: '参加バッジをカードにはる',
      complete: '完走バッジをカードにはる',
    },
    usedBadge: {
      participation: '参加バッジ（カードにはってあります）',
      complete: '完走バッジ（カードにはってあります）',
    },
    removeBadge: {
      participation: '参加バッジをはがす',
      complete: '完走バッジをはがす',
    },
    // Read after the name of a sticker on the card.
    stickerHint:
      'EnterキーかSpaceキーで選び、矢印キーで動かします。Deleteキーではがし、Escキーで選択をやめます。',
    noCard: {
      title: 'まだカードはありません',
      body: '必須ミッションをすべて終えると、完走バッジと思い出カードができます。',
      action: 'ミッションへ',
    },
  },
  // Card detail (S14: src/features/card/CardDetailScreen.tsx).
  cardDetail: {
    title: 'カード',
    missionLabel: 'ミッション',
    missionValue: (done: number, total: number) => `${done} / ${total} 完了`,
    memoLabel: 'メモ',
    memoEmpty: 'メモはまだありません。',
    editMemo: 'メモを編集',
    memoCounter: (length: number, max: number) => `${length} / ${max}`,
    saveMemo: '保存する',
    savingMemo: '保存中…',
    cancelMemo: 'キャンセル',
    memoSaved: 'メモを保存しました。',
    // Button beside the share button: leaves the card for the home screen.
    toHome: 'ホームへ',
    // Under the card: opens the sticker arrangement (S13) for this card again.
    rearrangeStickers: 'バッジをはり直す',
    // Under the card: saves the card image on the device (the share button opens the sheet).
    saveImage: '画像を保存',
    // Above the card: the cards beside this one in my collection.
    otherCards: 'ほかのカード',
    newerCard: '‹ 新しいカード',
    olderCard: '前のカード ›',
    // In the memo form while it is empty: fills in what I wrote for the text mission.
    useMissionText: 'ミッションのひとことを使う',
    // Under the card: puts another photo on the card.
    changePhoto: '写真を変える',
    photoChanging: '変更中…',
    photoChanged: '写真を変えました。',
    photoFailed: '写真を変えられませんでした。もう一度お試しください。',
    // Keys are API error codes of PATCH /experience-cards/{cardId}, plus UNKNOWN (network,
    // server and every other error).
    memoErrors: {
      VALIDATION_ERROR: 'メモは500文字以内で入力してください。',
      UNKNOWN: '保存できませんでした。もう一度お試しください。',
    },
    notFound: {
      title: 'カードが見つかりません',
      body: 'URLが正しいか、もう一度ご確認ください。',
      action: 'マイページへ',
    },
    share: '共有する',
    sharePreparing: '準備中…',
    shareFailed: '共有できませんでした。もう一度お試しください。',
    saveFailed: '画像を保存できませんでした。もう一度お試しください。',
    // The browser refused the share sheet because the image was not ready at the tap. It is now.
    shareTapAgain: '画像の準備ができました。もう一度タップしてください。',
    // Overlay with the image where the share sheet cannot take a file (S14, in-app browsers).
    sharePreview: {
      title: '共有用の画像',
      imageAlt: '思い出カードの画像',
      hint: '自動で保存されないときは、画像を長押しして保存してください。',
      close: '閉じる',
    },
    // A title or venue that is too long for its line in the share image.
    shareImageCut: (text: string) => `${text}…`,
  },
  // The emoji a person shows instead of a profile photo (src/shared/ui/EmojiAvatar.tsx).
  avatarEmoji: {
    // What a screen reader says for the avatar.
    label: (name: string) => `アイコン：${name}`,
    // The set to choose from on My Page (in this order), each with its spoken name.
    names: {
      '🐱': 'ねこ',
      '🐶': 'いぬ',
      '🐰': 'うさぎ',
      '🐻': 'くま',
      '🐼': 'パンダ',
      '🦊': 'きつね',
      '🐧': 'ペンギン',
      '🐥': 'ひよこ',
      '🚃': '電車',
      '🚅': '新幹線',
      '🛫': '飛行機',
      '🎫': 'きっぷ',
      '🧳': 'スーツケース',
      '📷': 'カメラ',
      '🌸': 'さくら',
      '🍙': 'おにぎり',
    },
  },
  // My Page (S15: src/features/mypage/MyPageScreen.tsx).
  myPage: {
    // Screen name for screen readers in the states without the visible heading.
    screenName: 'マイページ',
    loginStatus: {
      line: 'LINEでログイン中',
      demo: 'ゲストでログイン中',
    },
    // Changing my display name: the pencil beside the name and the small form it opens.
    profile: {
      editName: '名前を編集',
      nameLabel: '名前（50文字まで）',
      changePhoto: 'プロフィール写真を変える',
      photoChanging: '写真を変更中…',
      photoFailed: '写真を変えられませんでした。もう一度お試しください。',
      emojiAdd: 'アイコンを絵文字にする',
      emojiChange: 'アイコンの絵文字を変える',
      emojiTitle: 'アイコンにする絵文字を選ぶ',
      emojiRemove: '絵文字を外す',
      bioAdd: '自己紹介を書く（趣味や好きなこと）',
      editBio: '自己紹介を編集',
      bioLabel: '自己紹介（200文字まで）',
      bioPlaceholder: '例：カフェめぐりと写真が好きです。',
      save: '保存する',
      saving: '保存中…',
      cancel: 'キャンセル',
      // Keys are API error codes of PATCH /me, plus UNKNOWN (network, server and every other error).
      errors: {
        VALIDATION_ERROR: '名前は1〜50文字で入力してください。',
        UNKNOWN: '保存できませんでした。もう一度お試しください。',
      },
    },
    stats: {
      verified: '参加',
      complete: '完走',
      companion: '同行',
      // Accessible name of a count: it is a button to the list behind it.
      jump: (label: string, count: number) => `${label} ${count}。一覧を見る`,
    },
    // Keys are API error codes of GET /me and GET /me/summary, plus UNKNOWN (network, server and
    // every other error).
    errors: {
      UNAUTHORIZED: {
        title: 'ログインが必要です',
        body: 'ログインし直してから、もう一度お試しください。',
      },
      UNKNOWN: {
        title: '読み込めませんでした',
        body: '通信状態を確認して、もう一度お試しください。',
      },
    },
    // One line under the heading of a section that could not load (the retry button is
    // common.retry).
    sectionError: 'うまく読み込めませんでした。',
    badges: {
      title: 'バッジ',
      count: (count: number) => `${count}`,
      listLabel: '手に入れたバッジ',
      empty: 'まだバッジはありません。',
      // The dashed "?" at the end of the row.
      placeholder: 'まだ手に入れていないバッジ',
      // Accessible name of a badge: the event it was earned at.
      name: {
        participation: (eventTitle: string) => `${eventTitle} の参加バッジ`,
        complete: (eventTitle: string) => `${eventTitle} の完走バッジ`,
      },
      // The same without an event (it no longer exists).
      nameOnly: {
        participation: '参加バッジ',
        complete: '完走バッジ',
      },
      // The glyph text on the stamps (Figma: Shippori Mincho).
      label: {
        participation: '参加',
        complete: '完走',
      },
      placeholderMark: '?',
      // Under the row, for the stamp that was tapped.
      earnedOn: (date: string) => `${date}に獲得`,
      toEvent: 'イベントを見る',
    },
    cards: {
      title: '思い出カード',
      showAll: 'すべて見る',
      showLess: '閉じる',
      // Accessible name of a card thumbnail (it is a link to the card).
      cardName: (eventTitle: string) => `${eventTitle} の思い出カード`,
      empty: {
        title: 'カードはまだありません',
        body: 'ミッションを終えると、ここに思い出カードが並びます。',
      },
    },
    menu: {
      participations: '参加したイベント',
      companions: '同行の記録',
      notifications: 'お知らせ',
      tickets: '予約券',
      logout: 'ログアウト',
      // Asked after the logout row. The note is for a guest only.
      logoutConfirm: 'ログアウトしますか？',
      logoutGuestNote: 'ゲストはログアウトすると、いまのカードやバッジにもう戻れません。',
      logoutYes: 'ログアウトする',
      logoutNo: 'やめる',
    },
    // The alerts LINE sent me, under the menu row "お知らせ".
    notifications: {
      empty: 'お知らせはまだありません。',
      eventGone: '終了したイベント',
      meta: (date: string) => `${date}に届きました`,
      metaWithCondition: (date: string, condition: string) => `${date}に届きました ・ ${condition}`,
    },
    // My companion record under "同行の記録": posts I wrote and posts I joined.
    companions: {
      empty: '同行の記録はまだありません。',
      // Meeting day and people: "11/28(土) ・ 2/3人".
      meta: (date: string, memberCount: number, capacity: number) =>
        `${date} ・ ${memberCount}/${capacity}人`,
      // After the line above, on a post of someone else that I joined.
      joinedSuffix: ' ・ 参加',
      // Same words as the companion screens (S06).
      status: { OPEN: '募集中', FULL: '満席', CLOSED: '締切' },
    },
    participations: {
      verified: '認証済み',
      unverified: '未認証',
      empty: '参加したイベントはまだありません。',
      // Link under an event: the next step of that visit.
      next: {
        checkIn: '改札へ',
        missions: 'ミッションへ',
        card: 'カードを見る',
      },
    },
    bookmarks: {
      title: 'ブックマーク',
      // Button on a row: takes the event out of the list. The line that follows offers it back.
      remove: '外す',
      removeLabel: (title: string) => `${title} をブックマークから外す`,
      removed: (title: string) => `「${title}」を外しました。`,
      undo: '元に戻す',
      changeFailed: 'ブックマークを変更できませんでした。もう一度お試しください。',
      empty: {
        title: 'ブックマークはまだありません',
        body: 'イベント詳細の右上のボタンで追加できます。',
      },
    },
  },
  // Saved conditions, reservation tickets (S17: src/features/ticket).
  reservationTicket: {
    title: '予約券',
    description: '条件を予約しておくと、合うイベントが出たときにLINEでお知らせします。',
    listLabel: '予約券の一覧',
    // Small heading on each card.
    cardLabel: '予約券',
    // Pill on a ticket whose condition has matched a new event.
    arrived: '届きました',
    savedOn: (date: string) => `${date}に保存`,
    delete: '削除',
    // Accessible name of the delete button: says which ticket it removes.
    deleteLabel: (condition: string) => `${condition} の予約券を削除`,
    // Asked after the delete button, with the two answers.
    confirmDelete: 'この予約券を削除しますか？',
    confirm: '削除する',
    keep: 'やめる',
    deleted: '予約券を削除しました。',
    deleteError: '削除できませんでした。もう一度お試しください。',
    // Link on a ticket an event has arrived for: opens the alert page of that event (S18).
    viewArrived: '届いたイベントを見る',
    // Button under the list: to the AI concierge (S16), where a ticket is made.
    newReservation: '窓口で新しく予約する',
    // A ticket made from the conditions the AI concierge (S16) handed over.
    creating: '予約券をつくっています。',
    created: '予約券をつくりました。',
    alreadyExists: '同じ条件の予約券がすでにあります。',
    createError: '予約券をつくれませんでした。',
    // Parts of the one-line condition text of a new ticket. Same words as the server's chips.
    companion: { alone: '一人で', together: '誰かと' },
    conditionSeparator: '、',
    // The condition text when the concierge handed over no condition at all.
    anyCondition: '条件なし',
    empty: {
      title: '予約券はまだありません',
      body: 'AI窓口で条件を保存すると、ここに並びます。',
    },
    // Keys are API error codes of GET /saved-conditions, plus UNKNOWN (network, server and every other
    // error).
    errors: {
      UNAUTHORIZED: {
        title: 'ログインが必要です',
        body: 'ログインし直してから、もう一度お試しください。',
      },
      UNKNOWN: {
        title: '読み込めませんでした',
        body: '通信状態を確認して、もう一度お試しください。',
      },
    },
  },
  // The page a LINE alert opens when a new event matches a saved condition (S18:
  // src/features/notification).
  notification: {
    // Screen name for screen readers while the page is loading or failed.
    screenName: 'お知らせ',
    title: '条件に合うイベントが見つかりました',
    conditionLead: '予約していた条件',
    // The saved condition, quoted.
    condition: (condition: string) => `「${condition}」`,
    eventCardLabel: '見つかったイベント',
    viewEvent: 'イベントを見る',
    viewTickets: '予約券を見る',
    notFound: {
      title: 'お知らせが見つかりません',
      body: 'リンクが正しいか、もう一度ご確認ください。',
      home: 'ホームへ',
    },
    // Keys are API error codes of GET /notifications/{id}, plus UNKNOWN (network, server and
    // every other error). NOTIFICATION_NOT_FOUND has its own block above.
    errors: {
      UNAUTHORIZED: {
        title: 'ログインが必要です',
        body: 'ログインし直してから、もう一度お試しください。',
      },
      UNKNOWN: {
        title: '読み込めませんでした',
        body: '通信状態を確認して、もう一度お試しください。',
      },
    },
  },
} as const
