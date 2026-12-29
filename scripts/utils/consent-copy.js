import { localeForPath } from '../tracker/locales.js';

/**
 * Banner language for a path. Locale homes and articles follow the path prefix.
 * The root and anything outside a locale tree (tracker, tools) stay English.
 * @param {string} pathname
 * @returns {string}
 */
export function consentLanguage(pathname) {
  return localeForPath(pathname) || 'en';
}

/**
 * Short UI copy for every locale the site serves. The banner is not authored:
 * one choice, the same on every page, translated with the URL.
 */
export const CONSENT_COPY = {
  en: {
    settings: 'Cookies',
    title: 'Cookies',
    description: 'One cookie on this site remembers your choice. Google Analytics and Microsoft Clarity stay off unless you accept them.',
    accept: 'Accept',
    reject: 'Reject',
    preferences: 'Preferences',
    preferencesTitle: 'Cookie preferences',
    save: 'Save choice',
    close: 'Close',
    choiceTitle: 'Your choice',
    choice: 'Google Analytics runs by default outside the consent regions. Session replay stays off until you turn it on. You can change this later with the Cookies button.',
    necessaryTitle: 'Necessary',
    necessary: 'Stores your accept or reject choice in a first-party cookie. The site cannot remember the decision without it. Always on.',
    analyticsTitle: 'Analytics',
    analytics: 'Google Analytics counts page visits. It sets cookies.',

    replayTitle: 'Session replay',
    replay: 'Microsoft Clarity records how pages are used. It stays off until you turn it on.',
  },
  de: {
    settings: 'Cookies',
    title: 'Cookies',
    description: 'Ein Cookie dieser Website merkt sich deine Entscheidung. Google Analytics und Microsoft Clarity bleiben aus, bis du zustimmst.',
    accept: 'Akzeptieren',
    reject: 'Ablehnen',
    preferences: 'Auswahl',
    preferencesTitle: 'Cookie-Einstellungen',
    save: 'Auswahl speichern',
    close: 'Schließen',
    choiceTitle: 'Deine Entscheidung',
    choice: 'Google Analytics läuft außerhalb der Einwilligungsregionen standardmäßig. Die Sitzungsaufzeichnung bleibt aus, bis du sie einschaltest. Später änderst du das über den Button Cookies.',
    necessaryTitle: 'Notwendig',
    necessary: 'Speichert deine Entscheidung in einem Cookie dieser Website. Ohne ihn kann die Website die Entscheidung nicht behalten. Immer aktiv.',
    analyticsTitle: 'Analyse',
    analytics: 'Google Analytics zählt Seitenaufrufe und setzt Cookies.',

    replayTitle: 'Sitzungsaufzeichnung',
    replay: 'Microsoft Clarity zeichnet auf, wie Seiten genutzt werden. Es bleibt aus, bis du es einschaltest.',
  },
  fr: {
    settings: 'Cookies',
    title: 'Cookies',
    description: 'Un cookie de ce site mémorise ce choix. Google Analytics et Microsoft Clarity restent désactivés tant que vous n’acceptez pas.',
    accept: 'Accepter',
    reject: 'Refuser',
    preferences: 'Préférences',
    preferencesTitle: 'Préférences de cookies',
    save: 'Enregistrer',
    close: 'Fermer',
    choiceTitle: 'Votre choix',
    choice: 'Google Analytics fonctionne par défaut hors des régions soumises au consentement. La relecture de session reste désactivée tant que vous ne l’activez pas. Le bouton Cookies permet de changer d’avis.',
    necessaryTitle: 'Nécessaires',
    necessary: 'Enregistre votre choix dans un cookie de ce site. Sans lui, le site ne peut pas retenir la décision. Toujours actifs.',
    analyticsTitle: 'Analyse',
    analytics: 'Google Analytics compte les visites et dépose des cookies.',

    replayTitle: 'Relecture de session',
    replay: 'Microsoft Clarity enregistre l’usage des pages. Il reste désactivé tant que vous ne l’activez pas.',
  },
  es: {
    settings: 'Cookies',
    title: 'Cookies',
    description: 'Una cookie de este sitio recuerda tu elección. Google Analytics y Microsoft Clarity siguen apagados hasta que aceptes.',
    accept: 'Aceptar',
    reject: 'Rechazar',
    preferences: 'Preferencias',
    preferencesTitle: 'Preferencias de cookies',
    save: 'Guardar',
    close: 'Cerrar',
    choiceTitle: 'Tu elección',
    choice: 'Google Analytics funciona por defecto fuera de las regiones que exigen consentimiento. La repetición de sesión sigue apagada hasta que la actives. Puedes cambiarlo después con el botón Cookies.',
    necessaryTitle: 'Necesarias',
    necessary: 'Guarda tu elección en una cookie de este sitio. Sin ella, el sitio no puede recordar la decisión. Siempre activas.',
    analyticsTitle: 'Análisis',
    analytics: 'Google Analytics cuenta las visitas y crea cookies.',

    replayTitle: 'Repetición de sesión',
    replay: 'Microsoft Clarity registra cómo se usan las páginas. Sigue apagado hasta que lo actives.',
  },
  it: {
    settings: 'Cookie',
    title: 'Cookie',
    description: 'Un cookie di questo sito ricorda la scelta. Google Analytics e Microsoft Clarity restano disattivati finché non accetti.',
    accept: 'Accetta',
    reject: 'Rifiuta',
    preferences: 'Preferenze',
    preferencesTitle: 'Preferenze cookie',
    save: 'Salva',
    close: 'Chiudi',
    choiceTitle: 'La tua scelta',
    choice: 'Google Analytics è attivo per impostazione predefinita fuori dalle aree che richiedono il consenso. La registrazione della sessione resta disattivata finché non la attivi. Puoi cambiarlo dopo con il pulsante Cookie.',
    necessaryTitle: 'Necessari',
    necessary: 'Memorizza la scelta in un cookie di questo sito. Senza, il sito non può ricordare la decisione. Sempre attivi.',
    analyticsTitle: 'Analisi',
    analytics: 'Google Analytics conta le visite e imposta cookie.',

    replayTitle: 'Registrazione della sessione',
    replay: 'Microsoft Clarity registra come vengono usate le pagine. Resta disattivato finché non lo attivi.',
  },
  pt: {
    settings: 'Cookies',
    title: 'Cookies',
    description: 'Um cookie deste site guarda a sua escolha. O Google Analytics e o Microsoft Clarity ficam desligados até que aceite.',
    accept: 'Aceitar',
    reject: 'Recusar',
    preferences: 'Preferências',
    preferencesTitle: 'Preferências de cookies',
    save: 'Guardar',
    close: 'Fechar',
    choiceTitle: 'A sua escolha',
    choice: 'O Google Analytics funciona por predefinição fora das regiões que exigem consentimento. A repetição de sessão fica desligada até a ativar. Pode alterar isto depois com o botão Cookies.',
    necessaryTitle: 'Necessários',
    necessary: 'Guarda a sua escolha num cookie deste site. Sem ele, o site não consegue lembrar a decisão. Sempre ativos.',
    analyticsTitle: 'Análise',
    analytics: 'O Google Analytics conta visitas e cria cookies.',

    replayTitle: 'Repetição de sessão',
    replay: 'O Microsoft Clarity regista como as páginas são usadas. Fica desligado até o ativar.',
  },
  pl: {
    settings: 'Cookies',
    title: 'Pliki cookie',
    description: 'Jeden plik cookie tej witryny zapamiętuje ten wybór. Google Analytics i Microsoft Clarity pozostają wyłączone, dopóki nie wyrazisz zgody.',
    accept: 'Akceptuj',
    reject: 'Odrzuć',
    preferences: 'Ustawienia',
    preferencesTitle: 'Ustawienia plików cookie',
    save: 'Zapisz',
    close: 'Zamknij',
    choiceTitle: 'Twój wybór',
    choice: 'Google Analytics działa domyślnie poza regionami wymagającymi zgody. Nagranie sesji pozostaje wyłączone, dopóki go nie włączysz. Później zmienisz to przyciskiem Cookies.',
    necessaryTitle: 'Niezbędne',
    necessary: 'Zapisuje wybór w pliku cookie tej witryny. Bez niego witryna nie zapamięta decyzji. Zawsze włączone.',
    analyticsTitle: 'Analityka',
    analytics: 'Google Analytics liczy odwiedziny i ustawia pliki cookie.',

    replayTitle: 'Nagranie sesji',
    replay: 'Microsoft Clarity rejestruje sposób korzystania ze stron. Pozostaje wyłączone, dopóki go nie włączysz.',
  },
  ja: {
    settings: 'クッキー',
    title: 'クッキー',
    description: 'このサイトは、選択を覚えるために自サイトの Cookie を1つ保存します。Google Analytics と Microsoft Clarity は、同意するまで読み込みません。',
    accept: '同意する',
    reject: '拒否する',
    preferences: '設定',
    preferencesTitle: 'クッキーの設定',
    save: '保存する',
    close: '閉じる',
    choiceTitle: 'あなたの選択',
    choice: '同意が必要な地域以外では、Google Analytics は初期状態で動作します。セッションの記録はオンにするまで停止したままです。あとから「クッキー」ボタンで変更できます。',
    necessaryTitle: '必須',
    necessary: '同意または拒否を、このサイトの Cookie に保存します。これがないと選択を覚えられません。常に有効です。',
    analyticsTitle: '分析',
    analytics: 'Google Analytics はページの閲覧数を数え、Cookie を設定します。',

    replayTitle: 'セッションの記録',
    replay: 'Microsoft Clarity はページの使われ方を記録します。オンにするまで停止したままです。',
  },
  ko: {
    settings: '쿠키',
    title: '쿠키',
    description: '이 사이트는 선택을 기억하려고 자체 쿠키 하나를 저장합니다. Google Analytics와 Microsoft Clarity는 동의하기 전까지 불러오지 않습니다.',
    accept: '동의',
    reject: '거부',
    preferences: '설정',
    preferencesTitle: '쿠키 설정',
    save: '저장',
    close: '닫기',
    choiceTitle: '선택',
    choice: '동의가 필요한 지역이 아니면 Google Analytics는 기본으로 동작합니다. 세션 기록은 켜기 전까지 꺼져 있습니다. 나중에 쿠키 버튼으로 바꿀 수 있습니다.',
    necessaryTitle: '필수',
    necessary: '동의 또는 거부를 이 사이트의 쿠키에 저장합니다. 이 쿠키가 없으면 선택을 기억할 수 없습니다. 항상 켜져 있습니다.',
    analyticsTitle: '분석',
    analytics: 'Google Analytics는 페이지 방문을 세고 쿠키를 설정합니다.',

    replayTitle: '세션 기록',
    replay: 'Microsoft Clarity는 페이지 사용을 기록합니다. 켜기 전까지 꺼져 있습니다.',
  },
  'zh-cn': {
    settings: 'Cookie',
    title: 'Cookie',
    description: '本站会保存一个第一方 Cookie，用来记住这次选择。除非你同意，否则不会加载 Google Analytics 和 Microsoft Clarity。',
    accept: '同意',
    reject: '拒绝',
    preferences: '偏好',
    preferencesTitle: 'Cookie 偏好',
    save: '保存',
    close: '关闭',
    choiceTitle: '你的选择',
    choice: '在需要同意的地区之外，Google Analytics 默认运行。会话回放在你打开之前保持关闭。之后可以用 Cookie 按钮更改。',
    necessaryTitle: '必要',
    necessary: '用本站的 Cookie 记住你同意或拒绝的选择。没有它，网站无法记住这个决定。始终开启。',
    analyticsTitle: '分析',
    analytics: 'Google Analytics 统计页面访问，并会设置 Cookie。',

    replayTitle: '会话回放',
    replay: 'Microsoft Clarity 记录页面如何被使用。在你打开之前保持关闭。',
  },
  'zh-tw': {
    settings: 'Cookie',
    title: 'Cookie',
    description: '本站會儲存一個第一方 Cookie，用來記住這次選擇。除非你同意，否則不會載入 Google Analytics 和 Microsoft Clarity。',
    accept: '同意',
    reject: '拒絕',
    preferences: '偏好',
    preferencesTitle: 'Cookie 偏好',
    save: '儲存',
    close: '關閉',
    choiceTitle: '你的選擇',
    choice: '在需要同意的地區之外，Google Analytics 預設執行。工作階段重播在你開啟之前保持關閉。之後可以用 Cookie 按鈕更改。',
    necessaryTitle: '必要',
    necessary: '用本站的 Cookie 記住你同意或拒絕的選擇。沒有它，網站無法記住這個決定。一律開啟。',
    analyticsTitle: '分析',
    analytics: 'Google Analytics 統計頁面瀏覽，並會設定 Cookie。',

    replayTitle: '工作階段重播',
    replay: 'Microsoft Clarity 記錄頁面如何被使用。在你開啟之前保持關閉。',
  },
};

const COPY_KEYS = [
  'settings',
  'title',
  'description',
  'accept',
  'reject',
  'preferences',
  'preferencesTitle',
  'save',
  'close',
  'choiceTitle',
  'choice',
  'necessaryTitle',
  'necessary',
  'analyticsTitle',
  'analytics',
  'replayTitle',
  'replay',
];

/**
 * Copy for a path, with English when the locale has no translation yet.
 * @param {string} pathname
 * @returns {{ lang: string, copy: typeof CONSENT_COPY.en }}
 */
export function copyFor(pathname) {
  const detected = consentLanguage(pathname);
  const copy = CONSENT_COPY[detected];
  if (!copy || COPY_KEYS.some((key) => !copy[key])) {
    return { lang: 'en', copy: CONSENT_COPY.en };
  }
  return { lang: detected, copy };
}
