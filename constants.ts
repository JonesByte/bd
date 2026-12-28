import { Feature, Screenshot, ThemeData, FeedbackItem } from './types';

export const APP_NAME = "Byte Downloader";
export const APP_VERSION = "5.0.8"; 

// Preços
export const PRICE_ORIGINAL = { value: 147.00, display: "147,00" };
export const PRICE_PROMO = 89.96;
export const PRICE_INTL_ORIGINAL = 74.00;
export const PRICE_INTL_PROMO = 44.40;

export const FEATURES: Feature[] = [
  {
    id: 'videos-8k',
    title: 'Vídeos até 8K',
    description: 'Cole o link e escolha se quer vídeo em alta qualidade, áudio ou o arquivo original.',
    icon: 'video'
  },
  {
    id: 'playlist-selection',
    title: 'Playlists com Seleção',
    description: 'Abra a playlist, marque só o que quer baixar e deixe o Byte cuidar da fila.',
    icon: 'playlist'
  },
  {
    id: 'time-cuts',
    title: 'Cortes por Tempo',
    description: 'Escolha o início e o fim para baixar apenas o pedaço que interessa.',
    icon: 'scissors'
  },
  {
    id: 'photos',
    title: 'Fotos e Posts',
    description: 'Pegue fotos e posts de links compatíveis sem procurar ferramenta fora.',
    icon: 'image'
  },
  {
    id: 'thumbnails',
    title: 'Thumbnails em Alta',
    description: 'Veja e salve capas em alta resolução para usar em posts, canais e edições.',
    icon: 'layers'
  },
  {
    id: 'ai-upscale',
    title: 'Upscaling IA Local',
    description: 'Aumente e limpe imagens e vídeos até 4K no próprio PC, com modo Foto Pro.',
    icon: 'sparkles'
  },
  {
    id: 'byte-gemini',
    title: 'Byte Gemini',
    description: 'Converse com a IA dentro do Byte para tirar dúvidas, criar roteiros e acelerar ideias.',
    icon: 'bot'
  },
  {
    id: 'media-conversion',
    title: 'Conversão Vídeo/Áudio',
    description: 'Transforme vídeo e áudio para formatos prontos para editar, postar ou guardar.',
    icon: 'convert'
  },
  {
    id: 'photo-conversion',
    title: 'Conversão de Fotos',
    description: 'Troque o formato das imagens (PNG, JPG, WebP) mantendo tudo no mesmo fluxo.',
    icon: 'image'
  },
  {
    id: 'model-3d-conversion',
    title: 'Conversão 3D',
    description: 'Converta modelos 3D populares (GLB, OBJ, STL) em uma área feita para esse tipo de arquivo.',
    icon: 'box'
  },
  {
    id: 'transcription',
    title: 'Transcrição Inteligente',
    description: 'Transforme vídeo ou áudio em texto, legenda SRT ou TXT em poucos cliques.',
    icon: 'captions'
  },
  {
    id: 'mixer',
    title: 'Mixer e Masterização',
    description: 'Deixe voz e vídeo com som mais limpo, nivelado e pronto para publicar.',
    icon: 'sliders'
  },
  {
    id: 'plugin-install',
    title: 'Integração Nativa',
    description: 'Envie seus downloads direto para o Premiere Pro, After Effects ou DaVinci Resolve.',
    icon: 'zap'
  },
  {
    id: 'plugin-capture',
    title: 'Direto no Projeto',
    description: 'Os arquivos já caem no seu projeto ou bin de mídia, poupando muitos cliques e tempo.',
    icon: 'video'
  },
  {
    id: 'plugin-autocut',
    title: 'AutoCut',
    description: 'Selecione trechos e remova os silêncios de vídeos ou áudios diretamente na sua timeline.',
    icon: 'scissors'
  },
  {
    id: 'plugin-flow',
    title: 'Curvas e Suavidade',
    description: 'Ajuste a curva de velocidade (Flow) e aplique presets de animação nos keyframes com um clique.',
    icon: 'sparkles'
  },
  {
    id: 'plugin-autoloop',
    title: 'Auto Loop',
    description: 'Repita mídias selecionadas na timeline automaticamente sem sobrescrever outros clipes.',
    icon: 'refresh'
  },
  {
    id: 'plugin-transcription',
    title: 'Transcrição Whisper',
    description: 'Gere legendas perfeitas e alinhadas para os trechos selecionados usando IA ultrarrápida.',
    icon: 'captions'
  },
  {
    id: 'plugin-audio',
    title: 'Tratamento de Áudio',
    description: 'Separe voz e música, remova ruídos, nivele o volume e marque batidas musicais no seu editor.',
    icon: 'sliders'
  },
  {
    id: 'plugin-viral',
    title: 'Laboratório Beta',
    description: 'Recursos experimentais como detecção de recortes virais, estilos de legenda e color grading.',
    icon: 'bot'
  },
  {
    id: 'browser-extension',
    title: 'Sempre à Mão',
    description: 'A extensão fica no topo do seu navegador, pronta para puxar vídeos com apenas um clique.',
    icon: 'layers'
  },
  {
    id: 'config-downloads',
    title: 'Downloads Múltiplos',
    description: 'Baixe vários arquivos de uma vez só ou limite a fila para não travar a sua internet.',
    icon: 'queue'
  },
  {
    id: 'config-auto',
    title: 'Captura Automática',
    description: 'Copiou um link no computador? O Byte puxa sozinho e já deixa pronto para baixar.',
    icon: 'sparkles'
  },
  {
    id: 'config-folders',
    title: 'Organização Inteligente',
    description: 'Escolha exatamente onde salvar vídeos, fotos e áudios para achar tudo fácil depois.',
    icon: 'box'
  }
];
const SCREENSHOT_ASSET_VERSION = '20261208-header-align';

export const localizeScreenshotUrl = (url: string, lang?: string): string => {
  if (lang === 'en' || lang === 'es') {
    return url.replace(
      /\/bd\/screenshots\/v508\/(programa|plugin)\//,
      `/bd/screenshots/v508/${lang}/$1/`
    );
  }
  return url;
};

export const localizeScreenshots = (shots: Screenshot[], lang?: string): Screenshot[] => {
  if (lang !== 'en' && lang !== 'es') return shots;
  return shots.map((shot) => ({
    ...shot,
    url: localizeScreenshotUrl(shot.url, lang),
  }));
};

const PROGRAM_SCREENS: ReadonlyArray<{ file: string; label: string; caption: string }> = [
  { file: '01_videos', label: 'Vídeos', caption: 'Vídeos: baixe em até 8K, vários links de uma vez e recortes de lives.' },
  { file: '02_fotos', label: 'Fotos', caption: 'Fotos: Varredura inteligente com "Selecionar Todas" e download em alta resolução.' },
  { file: '03_thumbnails', label: 'Thumbnails', caption: 'Thumbnails: Extração rápida de capas em resolução máxima.' },
  { file: '04_chat', label: 'Byte IA', caption: 'Assistente de IA: peça em português e ele automatiza tarefas no app e no editor.' },
  { file: '05_upscaling_imagem', label: 'Upscale Imagem', caption: 'Qualidade 4K: aumente fotos em até 16x com IA, direto no seu PC.' },
  { file: '06_upscaling_video', label: 'Upscale Vídeo', caption: 'Vídeo em 4K: melhore a qualidade de vídeos, até durante o download.' },
  { file: '07_separar_audio', label: 'Separar Áudio', caption: 'Separar Áudio: Separação precisa de voz, música e efeitos com play rápido no Espaço.' },
  { file: '08_texto', label: 'Texto', caption: 'Roteiros e Notas: ideias, links, imagens e transcrições no mesmo lugar.' },
  { file: '09_plugin', label: 'Plugin', caption: 'Plugin Premiere & After Effects: Integração direta com a timeline e organizador de pastas.' },
  { file: '10_conversao_video_audio', label: 'Conversão', caption: 'Conversão de Vídeo e Áudio: rápida, com aceleração da placa de vídeo.' },
  { file: '11_conversao_foto', label: 'Conv. Fotos', caption: 'Converter Fotos: Conversão prática entre formatos de imagem.' },
  { file: '12_conversao_modelo_3d', label: 'Modelos 3D', caption: 'Modelos 3D: Ferramentas dedicadas para arquivos 3D.' },
  { file: '13_mixer', label: 'Mixer', caption: 'Mixer de Áudio: Masterização, nivelamento e waveform ao vivo.' }
];

const PLUGIN_SCREENS: ReadonlyArray<{ file: string; label: string; caption: string }> = [
  { file: '01_autocut', label: 'AutoCut', caption: 'Corte Automático: remove silêncios em segundos, mantendo a voz natural.' },
  { file: '02_baixar', label: 'Baixar', caption: 'Baixar na Timeline: Baixe direto do editor com organizador automático e pasta personalizável.' },
  { file: '03_sueive', label: 'Sueive', caption: 'Curvas de movimento: animações suaves e presets prontos em 1 clique.' },
  { file: '04_transicoes', label: '101+ Transições', caption: '101+ Transições de Texto: Animações profissionais com ponto de ancoragem automático.' },
  { file: '05_autoloop', label: 'Auto Loop', caption: 'Auto Loop: Repita mídias na timeline sem sobrescrever camadas.' },
  { file: '06_transcricao', label: 'Transcrição', caption: 'Transcrição Precisa: Maior fidelidade de sotaques e tradução direta de qualquer idioma.' },
  { file: '07_audio', label: 'Áudio IA', caption: 'Áudio IA: Separação de voz, limpeza e tratamento na timeline.' },
  { file: '08_mixer', label: 'Mixer', caption: 'Nova Aba Mixer: Espaço dedicado dentro do plugin para controle fino de áudio.' },
  { file: '09_musica', label: 'Música', caption: 'Música & Batidas: Trilhas e marcações sincronizadas ao ritmo.' },
  { file: '10_fx_atalhos', label: 'FX & Atalhos', caption: 'Efeitos e Atalhos: busca rápida de efeitos, pré-render e proxy em 1 clique.' },
  { file: '11_importar', label: 'Importar', caption: 'Aba Importar Atualizada: Lista das últimas tarefas do app para importar direto no projeto.' }
];

const PLUS_SCREENS: ReadonlyArray<{ file: string; label: string; caption: string }> = [
  { file: '15_builder3d_studio', label: 'Byte 3D Studio', caption: 'Byte 3D Studio: editor 3D completo com luzes PBR, timeline de keyframes, Rig e render Alpha direto pro Premiere.' },
  { file: '13_plus_tracker', label: 'Motion Tracker', caption: 'Motion Tracker IA: rastreamento 60fps com Seguir Câmera, Lock-On, Fixar Camada e Censura em 1 clique.' },
  { file: '12_plus_navegar', label: 'Navegador Plus', caption: 'Navegador no Editor: navegue no YouTube e na web dentro do Premiere com detecção HLS 4K e auto-importação.' },
  { file: '14_plus_byte3d', label: 'Byte 3D no Editor', caption: 'Byte 3D ao Vivo: prévia da câmera 3D sincronizada em tempo real dentro do Premiere e After Effects.' }
];

const createProgramScreenshots = (slug: string, idPrefix: string): Screenshot[] =>
  PROGRAM_SCREENS.map((item) => ({
    id: `${idPrefix}-prog-${item.file}`,
    url: `/bd/screenshots/v508/programa/${slug}/${item.file}.webp?v=${SCREENSHOT_ASSET_VERSION}`,
    label: item.label,
    caption: item.caption
  }));

const createPluginScreenshots = (slug: string, idPrefix: string): Screenshot[] =>
  PLUGIN_SCREENS.map((item) => ({
    id: `${idPrefix}-plug-${item.file}`,
    url: `/bd/screenshots/v508/plugin/${slug}/${item.file}.webp?v=${SCREENSHOT_ASSET_VERSION}`,
    label: item.label,
    caption: item.caption
  }));

const createPlusScreenshots = (slug: string, idPrefix: string): Screenshot[] =>
  PLUS_SCREENS.map((item) => ({
    id: `${idPrefix}-plus-${item.file}`,
    url: `/bd/screenshots/v508/plugin/${slug}/${item.file}.webp?v=20261228-plus-3d-v2`,
    label: item.label,
    caption: item.caption
  }));

// Temas oficiais (Programa Desktop + Plugin Premiere Pro 2026 + Plugin Plus & Byte 3D Studio)
export const THEMES: ThemeData[] = [
  {
    name: 'Byte',
    accent: '#00F0FF',
    description: 'A Identidade Principal. Azul marinho profundo com destaques em Ciano Neon e Roxo Elétrico.',
    screenshots: createProgramScreenshots('byte', 'byte'),
    pluginScreenshots: createPluginScreenshots('byte', 'byte'),
    plusScreenshots: createPlusScreenshots('byte', 'byte')
  },
  {
    name: 'Black',
    accent: '#E2E8F0',
    description: 'O Modo Noturno Puro. Preto absoluto com contornos limpos e foco total na mídia.',
    screenshots: createProgramScreenshots('black', 'black'),
    pluginScreenshots: createPluginScreenshots('black', 'black'),
    plusScreenshots: createPlusScreenshots('black', 'black')
  },
  {
    name: 'Red Laki',
    accent: '#FF2E4C',
    description: 'O Agressivo. Escuro intenso rasgado por contornos e ações em Vermelho Carmesim.',
    screenshots: createProgramScreenshots('red-laki', 'red'),
    pluginScreenshots: createPluginScreenshots('red-laki', 'red'),
    plusScreenshots: createPlusScreenshots('red-laki', 'red')
  },
  {
    name: 'Hacker',
    accent: '#00FF66',
    description: 'Clássico Terminal. Fundo preto com contraste cirúrgico em Verde Neon.',
    screenshots: createProgramScreenshots('hacker', 'hacker'),
    pluginScreenshots: createPluginScreenshots('hacker', 'hacker'),
    plusScreenshots: createPlusScreenshots('hacker', 'hacker')
  },
  {
    name: 'Dracula',
    accent: '#BD93F9',
    description: 'O Queridinho dos Devs. Cinza-azulado profundo com acentos roxos e pastéis equilibrados.',
    screenshots: createProgramScreenshots('dracula', 'dracula'),
    pluginScreenshots: createPluginScreenshots('dracula', 'dracula'),
    plusScreenshots: createPlusScreenshots('dracula', 'dracula')
  },
  {
    name: 'Vice Week',
    accent: '#FF5CA8',
    description: 'Edição especial inspirada em GTA 6, com neon rosa, coral e roxo cinematográfico.',
    screenshots: createProgramScreenshots('vice-week', 'vice'),
    pluginScreenshots: createPluginScreenshots('vice-week', 'vice'),
    plusScreenshots: createPlusScreenshots('vice-week', 'vice')
  }
];

export const PLUGIN_NATIVE_THEME = {
  name: 'Nativo',
  accent: '#2D8CEB',
  description: 'Tema Nativo do Premiere Pro. Adapta-se exatamente às cores originais da interface do editor.',
  pluginScreenshots: createPluginScreenshots('nativo', 'nativo'),
  plusScreenshots: createPlusScreenshots('nativo', 'nativo')
};
export const getFaqs = (isMercadoPago = false, brazilPromoActive = true) => [
  {
    question: brazilPromoActive ? "Por que custa R$ 89,96 sem mensalidade?" : "Por que custa R$ 147,00 sem mensalidade?",
    answer: "Porque o processamento pesado (cortes, conversões, áudio e Upscale) roda direto no seu próprio computador, sem depender de servidores pagos na nuvem pra cada uso. Em vez de cobrar assinatura mensal como a maioria das ferramentas de edição, você paga uma única vez pela licença vitalícia, com updates incluídos e 7 dias de garantia pela Hotmart."
  },
  {
    question: "Não dá pra criar essas ferramentas de graça usando IA?",
    answer: "Dá, sim — e pra uma tarefa bem simples isso até quebra um galho. O problema é o que ninguém conta antes de começar: **gerar o código é a parte fácil; deixar tudo estável e funcionando no meio de um projeto real é o que consome dias.**\n\nQuando você tem prazo de cliente estourando, um script improvisado vira mais uma dor de cabeça pra consertar: bug que aparece do nada, ferramenta que para de funcionar quando o Premiere ou o After Effects atualizam e até o risco de travar ou corromper um projeto importante na hora de entregar.\n\nNo Byte Downloader, eu já fiz essa parte pesada de engenharia, testes e correções por você. Em vez de perder tempo criando 1 ou 2 funções isoladas, você paga **uma única vez** pra já ter dezenas de recursos integrados no mesmo lugar, testados no dia a dia e sempre evoluindo — é instalar e focar no que realmente te traz retorno: editar mais rápido e entregar no prazo."
  },
  {
    question: "Como funciona a Licença Vitalícia?",
    answer: "Você paga uma única vez e o Byte Downloader é seu para sempre. Não há mensalidades, cobranças recorrentes ou taxas extras para futuras atualizações."
  },
  {
    question: "O Upscale de IA precisa de internet ou placa cara?",
    answer: "Não! A melhoria de imagem e vídeo para 4K roda 100% no seu PC, funciona em placas de vídeo comuns, sem créditos e sem fila. Só o chat com IA usa a sua própria chave gratuita do Google AI Studio."
  },
  {
    question: "O envio do programa é automático?",
    answer: isMercadoPago
      ? "Sim! Após o pagamento via Mercado Pago, envie o comprovante na DM do X \"Jones Byte\" com o seu e-mail para ter acesso imediato via Google Drive."
      : "Sim! Após a confirmação do pagamento na Hotmart, o download do instalador é liberado imediatamente. As atualizações seguintes são baixadas e instaladas automaticamente pelo próprio app."
  },
  {
    question: "Funciona em quais sites?",
    answer: "YouTube, Kick (inclusive lives e clipes), Instagram, TikTok, Facebook, X (Twitter), Twitch e quase toda a web, com vários links em fila e um navegador integrado para sites que pedem login."
  },
  {
    question: "Serve para Premiere, After Effects, Resolve e Vegas?",
    answer: "Sim! O Byte inclui o Plugin Principal e o Plugin Plus para Adobe Premiere Pro e After Effects (AutoCut, 101+ transições, legendas, Motion Tracker 60fps, Navegador HLS e Byte 3D Studio com render Alpha, tudo incluso sem custo extra). Os arquivos gerados (MP4, MOV Alpha, WAV, MP3, JPG, PNG, GLB) também funcionam no DaVinci Resolve, Vegas, CapCut e qualquer editor."
  }
];

export const FAQS = getFaqs(false);

// Feedbacks de Usuários
export const FEEDBACKS: FeedbackItem[] = [
  {
    id: 'feedback-youtube-nox',
    author: 'Noxxyz (@NoxxyEditor)',
    role: 'Editor e Criador de Conteúdo',
    stars: 5,
    text: 'A próxima dica, que eu tinha esquecido de falar no vídeo, é o Byte Downloader. Não estou sendo patrocinado, ele é pago e é feito por um brasileiro. Não posso falar o que esse app faz, mas ele é bem intuitivo.',
    url: 'https://i.ytimg.com/vi/zfINGxdh69c/hqdefault.jpg',
    caption: 'Noxxyz (@NoxxyEditor) recomenda o Byte Downloader no YouTube (3:09)',
    source: 'youtube',
    videoId: 'zfINGxdh69c',
    startSeconds: 189,
    avatar: '/bd/feedbacks/avatars/noxxyz.png'
  },
  {
    id: 'feedback-26',
    author: 'Luckyzera',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Rapaaaaz, esse programa tá sendo maravilhoso! Tô gostando mt e usando pros meus clientes. Precisava de uma forma de baixar vídeos com toda qualidade possível, mas além dessa ferramenta, decupar áudio na timeline e ajustar áudio... slk, q parada insana. Você é incrível, indicarei para todos sempre q possível',
    url: '/bd/feedbacks/feedback-26-v2.png',
    caption: 'Feedback de Luckyzera - Editor de Vídeo (Discord)',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/luckyzera.png'
  },
  {
    id: 'feedback-6',
    author: 'eodoglakk',
    role: 'Editor de Vídeos',
    stars: 5,
    text: 'Essa atualização melhorou DEMAIS tudo, muito gratificante usar o Byte Downloader nos meus trabalhos. PARABÉNS PELO TRABALHO, JONES!',
    url: '/bd/feedbacks/feedback-6-v2.png',
    caption: 'Feedback de eodoglakk - Editor de Vídeos (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/eodoglakk.png'
  },
  {
    id: 'feedback-1',
    author: 'temoki',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Darei 5 estrelas por conta da unificação de downloaders, já que ao invés de usar downloaders separados para sites diferentes eu consigo simplesmente baixar tudo diretamente do byte downloader, além de funções extras como conversão de arquivos e upscaling que são a 🍒',
    url: '/bd/feedbacks/feedback-1-v2.png',
    caption: 'Feedback de temoki - Editor de Vídeo',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/temoki.png'
  },
  {
    id: 'feedback-2',
    author: 'Arthur Claro',
    role: 'Criador de Conteúdo',
    stars: 5,
    text: 'Orra Jones, ficou absurdo! Deu certo aqui. Gostei bastante que você colocou para conseguir clipar o tempo. Isso é muito bom para quando quer pegar só um trecho do vídeo. Excelente trabalho!!',
    url: '/bd/feedbacks/feedback-2-v2.png',
    caption: 'Feedback de Arthur Claro - Criador de Conteúdo',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/arthur_claro.png'
  },
  {
    id: 'feedback-3',
    author: 'João Donizeti',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'O Jones responde rápido e o programa tá f*da, ele é muito atencioso com você. Até daria 1000 se fosse possível! Se eu fosse você compraria rapidamente.',
    url: '/bd/feedbacks/feedback-3-v2.png?v=20260713-real',
    caption: 'Feedback de João Donizeti - Editor de Vídeo',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/joao_donizeti.png'
  },
  {
    id: 'feedback-5',
    author: 'guuzera',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Comprei hoje, fiz uns testes básicos e tá filé pra algumas ideias que quero fazer.',
    url: '/bd/feedbacks/feedback-5-v2.png',
    caption: 'Feedback de guuzera - Editor de Vídeo',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/guuzera.png'
  },
  {
    id: 'feedback-7',
    author: 'Rafael Costa',
    role: 'Editor de Vídeos',
    stars: 5,
    text: 'Cara, o app ficou incrível, parabéns pelo trabalho. Essa última versão resolveu alguns dos problemas que tive em comparação às primeiras. Os downloads responderam bem e a UI ficou mais organizada. Tô para testar o plugin do Premiere, mas digo que valeu super a pena a aquisição.',
    url: '/bd/feedbacks/feedback-7-v2.png',
    caption: 'Feedback de Rafael Costa - Editor de Vídeos (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/rafael_costa.png'
  },
  {
    id: 'feedback-8',
    author: 'Thiag',
    role: 'Editor de Vídeos',
    stars: 5,
    text: 'PERNETA SEU VERME OLHA AI O PROGRAMA QUE EU USEI PRA TE SALVAR AQUELA VEZ',
    url: '/bd/feedbacks/feedback-8-v2.png',
    caption: 'Feedback de Thiag - Editor de Vídeos (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/thiag.png'
  },
  {
    id: 'feedback-9',
    author: 'KAILER',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Comprei teu programa e namoral, é milagroso, tava cansado de entrar em site suspeito pra baixar tudo menos o vídeo que eu queria haha, vale mt a pena',
    url: '/bd/feedbacks/feedback-9-v2.png',
    caption: 'Feedback de KAILER - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/kailer.png'
  },
  {
    id: 'feedback-10',
    author: 'ruikk',
    role: 'Editor e Criador de Conteúdo',
    stars: 5,
    text: 'O Byte é literalmente o sonho de todo editor de video e criador de conteúdo, além disso é feito por um brasileiro e tem um preço super generoso comparado com o tempo e dinheiro que ele te traz de retorno, vamo apoiar meu mano Jones!!',
    url: '/bd/feedbacks/feedback-10-v2.png',
    caption: 'Feedback de ruikk - Editor e Criador de Conteúdo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/ruikk.png'
  },
  {
    id: 'feedback-11',
    author: 'Liiki O Editor',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Um monte de gente comentou e perguntou sobre qual ferramenta eu uso: é o Byte Downloader desenvolvido pelo @JonesByte. Depois de mó tempo, finalmente as ferramentas de automatizar tempo na edição funcionaram pra mim.',
    url: '/bd/feedbacks/feedback-11-v2.png',
    caption: 'Feedback de Liiki O Editor - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/liiki.png'
  },
  {
    id: 'feedback-12',
    author: 'kise',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'to usando ha uns dias e ta muito brabo irmão ta agilizando mto o processo vei parabéns mano continua atualizando e vamo que vamo',
    url: '/bd/feedbacks/feedback-12-v2.png',
    caption: 'Feedback de kise - Editor de Vídeo',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/kise.png'
  },
  {
    id: 'feedback-13',
    author: 'Lucas (@luqkezin)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Tá insano esse projeto',
    url: '/bd/feedbacks/feedback-13-v2.png',
    caption: 'Feedback de Lucas (@luqkezin) - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/lucas.png'
  },
  {
    id: 'feedback-14',
    author: 'UnderDogg (@DoggUndr)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Só o fato de poder baixar uma parte especifica ja tinha despertado meu interesse. To adorando usar',
    url: '/bd/feedbacks/feedback-14-v2.png',
    caption: 'Feedback de UnderDogg (@DoggUndr) - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/underdogg.png'
  },
  {
    id: 'feedback-16',
    author: 'Douglas (@entaocara)',
    role: 'Criador de Conteúdo',
    stars: 5,
    text: 'Vai salvar pra criar conteúdo, peguei irmão. Sucesso sempre',
    url: '/bd/feedbacks/feedback-16-v2.png',
    caption: 'Feedback de Douglas (@entaocara) - Criador de Conteúdo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/douglas.png'
  },
  {
    id: 'feedback-17',
    author: 'Allan (@AllxnBRZ)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Vi sobre, achei bem interessante a proposta do seu programa, ainda mais pra mim que tenho preguiça de fazer um próprio kk, acabei de comprar, creio que vou gostar e usar muito!!',
    url: '/bd/feedbacks/feedback-17-v2.png',
    caption: 'Feedback de Allan (@AllxnBRZ) - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/allan.png'
  },
  {
    id: 'feedback-18',
    author: 'Hornet editor (@HornetSouls)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'rapaz, não é que o negócio é bom mesmo? curti pra krl @JonesByte',
    url: '/bd/feedbacks/feedback-18-v2.png',
    caption: 'Feedback de Hornet editor (@HornetSouls) - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/hornet.png'
  },
  {
    id: 'feedback-19',
    author: 'aMoon* (@amooneditora)',
    role: 'Editora de Vídeo',
    stars: 5,
    text: 'muito bom vey !! comprei e ja não vou conseguir viver sem muito chucro',
    url: '/bd/feedbacks/feedback-19-v2.png',
    caption: 'Feedback de aMoon* (@amooneditora) - Editora de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/amoon.png'
  },
  {
    id: 'feedback-20',
    author: 'roni YE (@realroniex)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'SENSACIONAL',
    url: '/bd/feedbacks/feedback-20-v2.png',
    caption: 'Feedback de roni YE (@realroniex) - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/roni.png'
  },
  {
    id: 'feedback-21',
    author: 'pabas (@pabasx)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'testado e aprovado 👍 muito bom rapaziada com tantas limitações de download hoje em dia, isso aqui é ouro!!',
    url: '/bd/feedbacks/feedback-21-v2.png',
    caption: 'Feedback de pabas (@pabasx) - Editor de Vídeo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/pabas.png'
  },
  {
    id: 'feedback-22',
    author: 'roni YE (@realroniex)',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Entro no twitter / Vejo programa foda / Compro o programa / Saio do twitter / Vou ser feliz',
    url: '/bd/feedbacks/feedback-22-v2.png',
    caption: 'Feedback de roni YE (@realroniex) - Compra Aprovada (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/roni.png'
  },
  {
    id: 'feedback-23',
    author: 'Safe Sol (@The_safe_sol)',
    role: 'Criador de Conteúdo',
    stars: 5,
    text: 'comprado chefe, barato dms slc',
    url: '/bd/feedbacks/feedback-23-v2.png',
    caption: 'Feedback de Safe Sol (@The_safe_sol) - Criador de Conteúdo (X / Twitter)',
    source: 'x',
    avatar: '/bd/feedbacks/avatars/safe_sol.png'
  },
  {
    id: 'feedback-24',
    author: 'Gui',
    role: 'Editor de Vídeo',
    stars: 5,
    text: 'Opa! Eu sou editor de clips de livestream e o Byte ta salvando MUITO a minha vida pra extrair 1 minuto de uma live de 3 horas! Só tenho a agradecer.',
    url: '/bd/feedbacks/feedback-24-v2.png',
    caption: 'Feedback de Gui - Editor de Clips e Vídeo (Discord)',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/gui.png'
  },
  {
    id: 'feedback-25',
    author: 'ImPeter',
    role: 'Membro BITS',
    stars: 5,
    text: 'So good guys, you need that!!',
    url: '/bd/feedbacks/feedback-25-v2.png',
    caption: 'Feedback de ImPeter - Membro BITS (Discord)',
    source: 'discord',
    avatar: '/bd/feedbacks/avatars/impeter.png'
  }
];

export const PAYMENT_LINK_BASE = "https://pay.hotmart.com/S104243634I";
export const DISCOUNT_CODE = "BYTE38,80";
export const DISCOUNT_CODE_INTL = "BYTE40";
export const SCHEDULED_PROMO_PRICE = PRICE_PROMO;
export const SCHEDULED_PROMO_DISCOUNT_LABEL = "38,8% OFF";
export const SCHEDULED_PROMO_DISCOUNT_PHRASE = "38,8% de desconto";
export const INTL_DISCOUNT_LABEL = "40% OFF";
export const PROMOTION_START_ISO = "2026-12-14T00:00:00-03:00";
export const PROMOTION_END_ISO = "2026-12-25T23:00:00-03:00";
export const PROMOTION_ENABLED = true;
export const PROMOTION_ALWAYS_ACTIVE = true;

export type OfferPhase = 'upcoming' | 'active' | 'ended';

export type OfferState = {
  phase: OfferPhase;
  promoPrice: number;
  discountCode: string | null;
  discountLabel: string;
  discountPhrase: string;
  isDiscountActive: boolean;
};

export const isPromotionActive = (now = Date.now()): boolean => {
  if (!PROMOTION_ENABLED) return false;
  if (PROMOTION_ALWAYS_ACTIVE) return true;
  const startTime = new Date(PROMOTION_START_ISO).getTime();
  const endTime = new Date(PROMOTION_END_ISO).getTime();
  return now >= startTime && now < endTime;
};

export const getCurrentOffer = (now = Date.now()): OfferState => {
  const startTime = new Date(PROMOTION_START_ISO).getTime();

  if (PROMOTION_ENABLED && !PROMOTION_ALWAYS_ACTIVE && now < startTime) {
    return {
      phase: 'upcoming',
      promoPrice: PRICE_ORIGINAL.value,
      discountCode: null,
      discountLabel: '',
      discountPhrase: '',
      isDiscountActive: false
    };
  }

  if (isPromotionActive(now)) {
    return {
      phase: 'active',
      promoPrice: SCHEDULED_PROMO_PRICE,
      discountCode: DISCOUNT_CODE,
      discountLabel: SCHEDULED_PROMO_DISCOUNT_LABEL,
      discountPhrase: SCHEDULED_PROMO_DISCOUNT_PHRASE,
      isDiscountActive: true
    };
  }

  return {
    phase: 'ended',
    promoPrice: PRICE_ORIGINAL.value,
    discountCode: null,
    discountLabel: '',
    discountPhrase: '',
    isDiscountActive: false
  };
};

export const getDiscountCode = () => getCurrentOffer().discountCode;
export const getPromoPrice = () => getCurrentOffer().promoPrice;
export const getDiscountLabel = () => getCurrentOffer().discountLabel;
export const getDiscountPhrase = () => getCurrentOffer().discountPhrase;

export const PAYMENT_LINK_EN = "https://pay.hotmart.com/S104243634I?off=s34fiz1b";
export const PAYMENT_LINK_ES = "https://pay.hotmart.com/S104243634I?off=hka7j0bt";

export const withHotmartDiscount = (baseUrl: string, code?: string | null): string => {
  const url = new URL(baseUrl);
  if (code) {
    url.searchParams.set("offDiscount", code);
  } else {
    url.searchParams.delete("offDiscount");
  }
  return url.toString();
};

export const getPaymentLink = (code?: string | null, lang?: string) => {
  if (lang === 'en') {
    const intlCode = code !== undefined ? code : (isPromotionActive() ? DISCOUNT_CODE_INTL : null);
    return withHotmartDiscount(PAYMENT_LINK_EN, intlCode);
  }
  if (lang === 'es' || lang === 'pt-PT') {
    const intlCode = code !== undefined ? code : (isPromotionActive() ? DISCOUNT_CODE_INTL : null);
    return withHotmartDiscount(PAYMENT_LINK_ES, intlCode);
  }
  const brCode = code !== undefined ? code : getCurrentOffer().discountCode;
  return withHotmartDiscount(PAYMENT_LINK_BASE, brCode);
};

export const PAYMENT_LINK = getPaymentLink();

// Capítulos do vídeo demo (/bd/byte-demo.mp4, 3:49). Tempos em segundos.
export interface VideoChapter {
  start: number;
  title: string;
  desc: string;
  tag?: string;
  shortTitle?: string;
  icon?: string;
}

export const DEMO_VIDEO_DURATION = 229;

export const VIDEO_CHAPTERS: VideoChapter[] = [
  { start: 0,   title: 'Aba Vídeos',                 shortTitle: 'Vídeos',         tag: 'Download 8K',      desc: 'Cole o link e baixe em alta qualidade', icon: 'download' },
  { start: 9,   title: 'Aba Fotos',                  shortTitle: 'Fotos',          tag: 'Imagens',          desc: 'Pesquise e salve imagens', icon: 'image' },
  { start: 17,  title: 'Byte IA · Byte Gemini',      shortTitle: 'Gemini IA',      tag: 'Chat IA',          desc: 'Chat com IA dentro do app', icon: 'bot' },
  { start: 21,  title: 'Byte IA · Upscaling',        shortTitle: 'Upscaling',      tag: 'Melhoria IA',      desc: 'Melhore imagens com IA local', icon: 'sparkles' },
  { start: 27,  title: 'Byte IA · Separar Áudio',    shortTitle: 'Separar Áudio',  tag: 'Stems',            desc: 'Voz, música e efeitos separados', icon: 'music' },
  { start: 33,  title: 'Byte IA · Transcrição',      shortTitle: 'Transcrição',    tag: 'Áudio em Texto',   desc: 'Áudio e vídeo em texto e legenda', icon: 'file-text' },
  { start: 36,  title: 'Estúdio · Plugin & AutoCut', shortTitle: 'AutoCut & Plugin', tag: 'Premiere/AE/DaVinci', desc: 'Premiere, After Effects e DaVinci + AutoCut', icon: 'scissors' },
  { start: 56,  title: 'Plugin · Curvas Bézier',     shortTitle: 'Curvas Bézier',  tag: 'Suavização',       desc: 'Presets de animação nos keyframes', icon: 'activity' },
  { start: 72,  title: 'Plugin · Auto Loop',         shortTitle: 'Auto Loop',      tag: 'Loop Clipes',      desc: 'Repita mídias na timeline', icon: 'repeat' },
  { start: 78,  title: 'Plugin · Transcrição',       shortTitle: 'Legendas Timeline', tag: 'Whisper IA',     desc: 'Legendas direto na timeline', icon: 'captions' },
  { start: 99,  title: 'Plugin · Estilos de Legenda', shortTitle: 'Estilos Legenda', tag: 'Presets Visuais', desc: 'Presets prontos para as legendas', icon: 'type' },
  { start: 111, title: 'Plugin · Áudio & Mixer',     shortTitle: 'Mixer Áudio',    tag: 'Tratamento',       desc: 'Voz, música e mixer na timeline', icon: 'sliders' },
  { start: 135, title: 'Plugin · Laboratório Beta',  shortTitle: 'Lab Beta',       tag: 'Recursos Beta',    desc: 'Recursos extras e experimentais', icon: 'flask-conical' },
  { start: 158, title: 'Conversão · Vídeo/Áudio',    shortTitle: 'Conversor',      tag: 'FFmpeg Turbo',     desc: 'Motor FFmpeg integrado', icon: 'refresh-cw' },
  { start: 165, title: 'Conversão · Foto e 3D',      shortTitle: 'Fotos & 3D',     tag: 'Formatos 3D',      desc: 'Imagens e modelos 3D', icon: 'box' },
  { start: 171, title: 'Estúdio · Mixer',            shortTitle: 'Mixer Master',   tag: 'Masterização',     desc: 'Mixagem e masterização do áudio', icon: 'volume-2' },
  { start: 191, title: 'Configurações',              shortTitle: 'Configurações',  tag: 'Ajustes',          desc: 'Ajustes do sistema e pastas', icon: 'settings' },
  { start: 212, title: 'Vídeos · Download em ação',  shortTitle: 'Download Real',  tag: 'Na Prática',       desc: 'Do link ao arquivo pronto', icon: 'play' }
];

export const MERCADO_PAGO_PAYMENT_LINK = "https://mpago.la/2xwHvjU";
export const MERCADO_PAGO_INSTRUCTION = 'Byte Downloader Vitalício (Envie o comprovante na DM do X "Jones Byte", junto com o email pra ter acesso via Google Drive)';
export const TWITTER_DM_LINK = "https://x.com/JonesByte";

export const isMercadoPagoRoute = (): boolean => {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = window.location.search.toLowerCase();
  return (
    path.includes('mercadopago') ||
    hash.includes('mercadopago') ||
    search.includes('mercadopago')
  );
};
