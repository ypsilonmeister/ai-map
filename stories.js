// ストーリー定義と実データとの照合。DOM と three.js に依存しない。
export { findEdgesBetween, validateStories } from './engine/stories_lib.js';

export const STORIES = [
  {
    id: 'S1',
    title: '注意の革命',
    title_en: 'The attention revolution',
    nodeIds: ['CHO_ENCDEC_2014', 'BAHDANAU_ATTN_2014', 'TRANSFORMER_2017', 'GPT_2018'],
    edgeTypes: ['派生', '影響', '派生'],
    text: [
      'Cho らが符号化と復号化の枠組みを示し、その発展形に Bahdanau らが注意を入れて、文のどこを見るかをモデル自身が学習できるようにした。',
      'Transformer は再帰を捨て、注意だけで系列を処理する形を示した。',
      'GPT は Transformer の復号側を育て、生成的な事前学習の進路を開いた。',
    ],
    text_en: [
      'Cho et al. framed translation as converting one sequence into another; Bahdanau et al. extended it with attention, letting the model learn where in the sentence to look.',
      'The Transformer dropped recurrence and processed sequences with attention alone.',
      'GPT grew the decoder side of the Transformer and opened the path of generative pretraining.',
    ],
    focus: [[0], [1], [2]],
  },
  {
    id: 'S2',
    title: '画像認識の爆発',
    title_en: 'The image recognition explosion',
    nodeIds: ['LENET5', 'ALEXNET', 'RESNET'],
    edgeTypes: ['系譜', '影響'],
    text: [
      'LeNet が畳み込みと学習を組み合わせ、手書き数字の認識を実用レベルにした。',
      'AlexNet が GPU と深い畳み込みで ImageNet を制し、深層学習の時代が始まった。',
      'ResNet の残差接続が深さの壁を破り、画像認識は人の精度に迫っていった。',
    ],
    text_en: [
      'LeNet combined convolutions with learning and made handwritten digit recognition practical.',
      'AlexNet, with GPUs and deep convolutions, won ImageNet and opened the deep learning era.',
      'ResNet\'s residual connections broke the depth barrier, and image recognition approached human accuracy.',
    ],
    focus: [[0], [1]],
  },
  {
    id: 'S3',
    title: '生成の系譜',
    title_en: 'The lineage of generation',
    nodeIds: ['DIFFUSION_2015', 'DDPM', 'LATENT_DIFFUSION', 'STABLE_DIFFUSION_2022'],
    edgeTypes: ['系譜', '派生', '派生'],
    text: [
      '拡散過程で画像を少しずつ壊し、その逆向きを学習して復元する生成の考え方が示された。',
      'DDPM が学習と生成の手順を定式化し、拡散モデルは画質で GAN に迫るようになった。',
      '潜在拡散は圧縮した潜在空間の中で拡散を行い文章からの生成を実用的にし、Stable Diffusion の重み公開で、生成は研究室から個人の手に渡った。',
    ],
    text_en: [
      'A way of generating by gradually destroying an image with a diffusion process, then learning to reverse it, was proposed.',
      'DDPM formalized the training and sampling procedures, and diffusion models began to rival GANs in image quality.',
      'Latent diffusion ran the process in a compressed latent space and made text-to-image practical; with Stable Diffusion releasing its weights, generation passed from laboratories into individual hands.',
    ],
    focus: [[0], [1], [2]],
  },
  {
    id: 'S4',
    title: '人とAIの距離',
    title_en: 'The closing distance between people and AI',
    nodeIds: ['TURING_TEST_1950', 'ELIZA_1966', 'CHATGPT_2022', 'CLAUDE_CODE_2025', 'MUSE_2026'],
    edgeTypes: ['影響', '影響', '影響', '影響'],
    text: [
      'チューリングが、機械の知能を人との対話で測る模倣ゲームを提案した。',
      'ELIZA は単純な応答で人の心を映し、利用者が機械に感情移入する姿を初めて見せた。',
      'ChatGPT で対話するAIは社会の日常に入り、人はAIに話しかけることに慣れていった。',
      'エージェントは開発者の仕事相手になり、やがて個人の暮らしに常駐し始めた。',
    ],
    text_en: [
      'Turing proposed the imitation game: judging machine intelligence through conversation with people.',
      'ELIZA, with only simple responses, mirrored people back to themselves and first showed users forming attachments to a machine.',
      'With ChatGPT, conversational AI entered everyday society, and people grew used to talking with AI.',
      'Agents became partners in developers\' work, and then began living alongside ordinary people.',
    ],
    focus: [[0], [1], [2], [3]],
  },
];
