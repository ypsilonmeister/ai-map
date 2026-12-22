// AIの関連地図の設定: 色・線種・文案・ラベルはここに寄せ、描画エンジンは engine/ (map-engine) が持つ。
export const PLAY_STEP = 2; // 1927〜2023年、約100年の幅に合わせた歩幅
export const INTRO_HIGHLIGHT_NODE = 'TRANSFORMER_2017';
export const LINEAGE_TYPES = ['系譜', '派生', '師弟']; // 系譜の道でたどる辺の種別
export const CROSS_MAP_LINKS = {
  'PERCEPTRON': { map: 'number-law-map', node: 'PERCEPTRON' },
  'TURING': { map: 'number-law-map', node: 'TURING_MACHINE' },
  'TURING_TEST_1950': { map: 'philosophy-map', node: 'MONO_TO_KOKORO' },
};
export const CROSS_MAP_NAMES = {
  'number-law-map': { ja: '数と法則の関連地図', en: 'Map of Numbers and Laws' },
  'philosophy-map': { ja: '思想と哲学の関連地図', en: 'Map of Philosophy' },
};

// ノード種別ごとの形状（map-engine Issue #27）: 人物=球、論文・モデル（発表された成果物）=板、概念・手法=八面体、組織（集団）=リング
export const TYPE_SHAPES = {
  '人物': { shape: 'sphere', ja: '人物', en: 'People' },
  '論文': { shape: 'plate', ja: '論文', en: 'Papers' },
  'モデル': { shape: 'plate', ja: 'モデル', en: 'Models' },
  '概念・手法': { shape: 'octahedron', ja: '概念・手法', en: 'Concepts & Methods' },
  '組織': { shape: 'ring', ja: '組織', en: 'Organizations' },
};
export const NODE_TYPE_OF = node => node.field || null;
export const EDGE_DEFAULT = '系譜'; // 未知の種別の既定線種
export const EDGE_DIMMED = '影響'; // ガイド表示で文字色を落とす種別

export const GROUP_COLORS = {
  '論文': 0x8fb8dd,
  'モデル': 0x2ec4b6,
  '人物': 0xf4842b,
  '組織': 0xf28bb4,
  '概念・手法': 0x8e7cc3,
};

export const EDGE_STYLES = {
  '系譜':     { color: 0x8fb8dd, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '派生':     { color: 0x2ec4b6, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '師弟':     { color: 0xffd166, opacity: 0.9,  dash: null,   guideWidth: 5, guideDash: null,   lineStyle: 'solid' },
  '影響':     { color: 0xffb38a, opacity: 0.7,  dash: [4, 2], guideWidth: 3, guideDash: [4, 2], lineStyle: 'dashed' },
  '確立':     { color: 0xf28bb4, opacity: 0.85, dash: null,   guideWidth: 4, guideDash: null,   lineStyle: 'solid' },
  '可能にした': { color: 0xa8d8a8, opacity: 0.7,  dash: [4, 2], guideWidth: 3, guideDash: [4, 2], lineStyle: 'dashed' },
};

export const STORAGE_KEY = 'ai-map:lang';

export const EN_GUIDE_CHARS_PER_SEC = 16;

export const STRINGS = {
  ja: {
    docTitle: 'AIの関連地図',
    metaDescription: 'チューリングの問いから Transformer、拡散モデル、対話する大規模言語モデルまで。AIの論文とモデルの系譜をたどる3D関連地図。',
    siteTitle: 'AIの関連地図',
    guideBtn: 'ガイド',
    aboutBtnLabel: 'この地図について',
    aboutBtnCompact: '説明',
    langSwitchAria: 'JA/EN: Switch to English',
    playText: ' 再生',
    pauseText: ' 停止',
    playAria: '再生',
    pauseAria: '停止',
    timeSliderAria: '表示する時期',
    settingsBtn: '表示設定',
    typeFilterLabel: '種別フィルタ:',
    typeFilterAll: 'すべて',
    typeMentorship: '師弟',
    typeDerivation: '派生',
    typeBorrowing: '借用',
    typeEstablished: '確立',
    typeEnabled: '可能にした',
    typeLineage: '系譜',
    typeInfluence: '影響',
    searchPlaceholder: 'ノード検索（名前・ID）',
    searchAria: 'ノード検索',
    epochOffLabel: 'エポックダイアログを表示しない',
    countLabel: (shown, total) => `ノード ${shown} / ${total}`,
    overviewBtn: '全体へ戻る',
    guideError: 'ガイドのデータが地図と一致しません',
    introAria: '導入',
    introCopy: '機械が学び始めてから、対話する知能に届くまで。',
    introSub: '系譜と派生の線が、AIの転換点を見せる。',
    introStartBtn: '注意の革命をたどる',
    introExploreBtn: '自由に探索',
    guidePanelAria: 'ストーリーガイド',
    guideStoriesAria: 'ストーリー選択',
    guidePrev: '前へ',
    guidePause: '一時停止',
    guideResume: '再開',
    guideNext: '次へ',
    guideExit: '終了',
    guideAnnounce: (step, total, type, nameA, nameB) => `${step} / ${total}、${type}、${nameA}と${nameB}`,
    guideBasis: (basis) => `根拠: ${basis}`,
    detailDefaultTitle: 'ノードを選んでください',
    detailDefaultBody: '球をクリックすると詳細が出ます。ドラッグで回転、ホイールで拡大縮小。',
    closeBtn: '閉じる',
    detailFieldLine: (field, group) => `種別: ${field}（${group}）`,
    detailYearLine: (yearLabel, conf) => (conf ? `年: ${yearLabel}（${conf}）` : `年: ${yearLabel}`),
    detailSourceLine: (source, id) => `出所: ${source} / ID: ${id}`,
    detailRelHeading: (hasRel) => (hasRel ? '関係 ' : '関係 なし'),
    detailRelItem: (type, name, basis) => (basis ? `${type} — ${name}（${basis}）` : `${type} — ${name}`),
    wikiLoading: 'Wikipediaを検索中…',
    wikiRead: 'Wikipediaで読む',
    wikiNotFound: 'Wikipediaでは見つかりませんでした',
    wikiError: 'Wikipediaの要約を取得できませんでした',
    wikiSearchLink: (name) => `Wikipediaで『${name}』を検索`,
    aboutBody1: '人工知能の論文・モデル・人物・組織・概念をノードに、関係をエッジに結んだ 3D 関連地図です。歴史的に確立した到達点だけを載せ、製品名だけのノードは作っていません。論文とモデルには、なるべく一次資料へのリンクを付けています。',
    aboutBody2Html: 'エッジは関係の種別ごとに描き分けています：<strong>系譜</strong>（淡青）／<strong>派生</strong>（青緑）／<strong>師弟</strong>（黄・太線）／<strong>影響</strong>（橙・破線）／<strong>確立</strong>（桃）／<strong>可能にした</strong>（淡緑・破線）。',
    aboutNote1: 'エッジは関係の年に到達し、かつ両端のノードが出現した後に表示されます。人物は生年（分からない場合は代表的な業績の年）、論文は公表年、モデルは公開年で現れます。',
    aboutNote2: '操作: 球をクリックすると詳細が出ます。ドラッグで回転、ホイールで拡大縮小、球をドラッグして離すとバネで戻ります。',
    epochContinue: 'つづける',
  },
  en: {
    docTitle: 'Map of AI',
    metaDescription: 'From Turing\'s question to the Transformer, diffusion models, and conversational large language models: a 3D map of the lineage of AI papers and models.',
    siteTitle: 'Map of AI',
    guideBtn: 'Guide',
    aboutBtnLabel: 'About this map',
    aboutBtnCompact: 'About',
    langSwitchAria: 'JA/EN: 日本語に切り替え',
    playText: ' Play',
    pauseText: ' Pause',
    playAria: 'Play',
    pauseAria: 'Pause',
    timeSliderAria: 'Timeline position',
    settingsBtn: 'Display settings',
    typeFilterLabel: 'Relation filter:',
    typeFilterAll: 'All',
    typeMentorship: 'Mentorship',
    typeDerivation: 'Derivation',
    typeBorrowing: 'Borrowing',
    typeEstablished: 'Established',
    typeEnabled: 'Enabled',
    typeLineage: 'Lineage',
    typeInfluence: 'Influence',
    searchPlaceholder: 'Search nodes (name or ID)',
    searchAria: 'Search nodes',
    epochOffLabel: 'Hide epoch cards',
    countLabel: (shown, total) => `Nodes: ${shown} / ${total}`,
    overviewBtn: 'Reset view',
    guideError: 'Guide data does not match the map',
    introAria: 'Introduction',
    introCopy: 'From machines that began to learn, to intelligence we can talk with.',
    introSub: 'Lines of lineage and derivation reveal the turning points of AI.',
    introStartBtn: 'Trace the attention revolution',
    introExploreBtn: 'Explore freely',
    guidePanelAria: 'Story guide',
    guideStoriesAria: 'Select a story',
    guidePrev: 'Prev',
    guidePause: 'Pause',
    guideResume: 'Resume',
    guideNext: 'Next',
    guideExit: 'Exit',
    guideAnnounce: (step, total, type, nameA, nameB) => `Step ${step} of ${total}: ${type} between ${nameA} and ${nameB}`,
    guideBasis: (basis) => `Basis: ${basis}`,
    detailDefaultTitle: 'Select a node',
    detailDefaultBody: 'Click a sphere to view details. Drag to rotate, scroll to zoom.',
    closeBtn: 'Close',
    detailFieldLine: (field, group) => `Type: ${field} (${group})`,
    detailYearLine: (yearLabel, conf) => (conf ? `Year: ${yearLabel} (${conf})` : `Year: ${yearLabel}`),
    detailSourceLine: (source, id) => `Source: ${source} / ID: ${id}`,
    detailRelHeading: (hasRel) => (hasRel ? 'Relations' : 'Relations: none'),
    detailRelItem: (type, name, basis) => (basis ? `${type} — ${name} (${basis})` : `${type} — ${name}`),
    wikiLoading: 'Searching Wikipedia…',
    wikiRead: 'Read on Wikipedia',
    wikiNotFound: 'No Wikipedia article found',
    wikiError: 'Could not load Wikipedia summary',
    wikiSearchLink: (name) => `Search Wikipedia for "${name}"`,
    aboutBody1: 'A 3D map of papers, models, people, organizations, and concepts in artificial intelligence, joined by their relations. Only historically established milestones are included; there are no nodes that are merely product names. Papers and models link to primary sources wherever possible.',
    aboutBody2Html: 'Edges are styled by relation type: <strong>Lineage</strong> (pale blue) / <strong>Derivation</strong> (teal) / <strong>Mentorship</strong> (yellow, thick) / <strong>Influence</strong> (orange, dashed) / <strong>Established</strong> (pink) / <strong>Enabled</strong> (pale green, dashed).',
    aboutNote1: 'An edge appears once its year is reached and both endpoint nodes have appeared. People appear by birth year (or the year of a representative work when unknown), papers by publication year, and models by release year.',
    aboutNote2: 'Controls: Click a sphere for details. Drag to rotate, scroll to zoom, and drag-and-release a sphere to see it spring back.',
    epochContinue: 'Continue',
  },
};

export const TYPE_LABELS = {
  '系譜': { ja: '系譜', en: 'Lineage' },
  '派生': { ja: '派生', en: 'Derivation' },
  '師弟': { ja: '師弟', en: 'Mentorship' },
  '影響': { ja: '影響', en: 'Influence' },
  '確立': { ja: '確立', en: 'Established' },
  '可能にした': { ja: '可能にした', en: 'Enabled' },
};

export const GROUP_LABELS = {
  '論文': { ja: '論文', en: 'Papers' },
  'モデル': { ja: 'モデル', en: 'Models' },
  '人物': { ja: '人物', en: 'People' },
  '組織': { ja: '組織', en: 'Organizations' },
  '概念・手法': { ja: '概念・手法', en: 'Concepts & Methods' },
};

export const CONF_LABELS = {
  '確実': { ja: '確実', en: 'Verified' },
  '確定': { ja: '確定', en: 'Verified' },
  '推定': { ja: '推定', en: 'Estimated' },
  '代表例': { ja: '代表例', en: 'Representative year' },
};
