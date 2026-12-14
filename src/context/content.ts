import type { Metadata } from "next";
import { pageAlternates } from "@/lib/site-seo";

export const locales = {
  "pt-BR": { path: "/", name: "Português", short: "PT", locale: "pt_BR", images: "pt" },
  en: { path: "/en", name: "English", short: "EN", locale: "en_US", images: "en" },
  es: { path: "/es", name: "Español", short: "ES", locale: "es_ES", images: "es" },
  zh: { path: "/zh", name: "繁體中文", short: "中文", locale: "zh_TW", images: "zh" },
};

export type Language = keyof typeof locales;

const pt = {
  skip: "Pular para o conteúdo", menu: "Menu", language: "Idioma",
  home: "Início", features: "Recursos", social: "Comunidade", help: "Dúvidas",
  download: "Baixar grátis", apple: "Baixar na", google: "Disponível no",
  title: "Sua próxima série", highlight: "começa aqui.",
  subtitle: "Descubra o que está em alta, veja onde assistir e acompanhe cada episódio com seus amigos.",
  tour: "Ver o app em ação", services: "Descubra onde assistir",
  guide: {
    name: "Tour interativo", back: "Voltar", restart: "Recomeçar", done: "Sua lista em grade",
    layout: "Formato dos cards", grid: "Grade",
    actions: {
      home: "Toque em Busca", busca: "Toque em Tendências", rank: "Abra Minha Lista",
      wide: "Toque no ícone de grade", op: "Escolha Grade",
    },
    notes: {
      home: "O Top 5 mostra as séries em alta. Vamos procurar outras opções?",
      busca: "Aqui ficam as sugestões e as próximas estreias. Agora veja o ranking.",
      rank: "Compare as séries mais populares e veja em quais plataformas assistir.",
      wide: "Aqui você retoma cada série de onde parou. Experimente mudar a visualização.",
      op: "Escolha como organizar as capas das séries que você acompanha.",
      grade: "Agora dá para ver mais capas de uma vez e conferir seu progresso em cada série.",
    },
  },
  gallery: "Por dentro do SeriesTrend",
  previous: "Tela anterior", next: "Próxima tela", close: "Fechar", zoom: "Ampliar",
  screens: {
    home: ["Top 5", "Veja as séries em alta hoje ou na semana, com notas e opções de streaming na sua região."],
    rank: ["Tendências", "Explore o Top 10 e compare a popularidade das séries por plataforma."],
    recommendations: ["Pra você", "Encontre novas séries com base no que você já assistiu."],
    wide: ["Minha Lista", "Marque os episódios que assistiu e retome cada série de onde parou."],
    busca: ["Busca", "Pesquise um título ou confira as próximas estreias e os episódios do dia."],
    badges: ["Conquistas", "Acompanhe suas conquistas e veja sua posição no ranking do mês."],
  },
  socialTitle: "O que seus amigos estão assistindo?",
  socialText: "Veja o que entrou na lista deles, reaja aos episódios assistidos e mande uma recomendação direto para quem vai gostar.",
  socialMore: "Compare séries em comum, acompanhe o ranking mensal e desbloqueie conquistas.",
  questions: "Dúvidas frequentes",
  faq: [
    ["Posso assistir às séries pelo SeriesTrend?", "O SeriesTrend mostra onde assistir. Para reproduzir um episódio, abra o serviço indicado. O catálogo e a assinatura dependem da plataforma e do país."],
    ["O app é gratuito?", "Sim. Você pode baixar e usar o SeriesTrend gratuitamente, com anúncios. O Premium inclui a filmografia completa do elenco e, no Android, a opção de fazer backup e restaurar registros de humor pelo Google Drive."],
    ["Quais celulares são compatíveis?", "O SeriesTrend funciona em iPhones a partir do iOS 16.4 e em celulares Android a partir da versão 8.0."],
    ["Posso trazer meu histórico do Trakt?", "Sim. Conecte sua conta do Trakt no app para sincronizar o histórico, as avaliações e a lista de séries."],
    ["Como vejo os streamings de outro país?", "Toque na sigla do país ao lado dos serviços de streaming e escolha a região que deseja consultar."],
  ],
  start: "Qual vai ser a série de hoje?",
  terms: "Termos de uso", privacy: "Privacidade", contact: "Contato",
};

export type Copy = typeof pt;

export const content: Record<Language, Copy> = {
  "pt-BR": pt,
  en: {
    skip: "Skip to content", menu: "Menu", language: "Language",
    home: "Home", features: "Features", social: "Community", help: "FAQ",
    download: "Get the app", apple: "Download on the", google: "Get it on",
    title: "Your next show", highlight: "starts here.",
    subtitle: "Discover what’s trending, find out where to watch and keep track of every episode with friends.",
    tour: "See the app in action", services: "Find out where to watch",
    guide: {
      name: "Interactive tour", back: "Back", restart: "Start over", done: "Your list in a grid",
      layout: "Card layout", grid: "Grid",
      actions: {
        home: "Tap Search", busca: "Tap Trending", rank: "Open My List",
        wide: "Tap the grid icon", op: "Choose Grid",
      },
      notes: {
        home: "The Top 5 shows what’s popular. Ready to find more shows?",
        busca: "Explore suggestions and upcoming premieres. Next, check the rankings.",
        rank: "Compare trending shows and see where to watch them.",
        wide: "Pick up where you left off. Try changing the way your shows are displayed.",
        op: "Choose how to organize the posters for the shows you follow.",
        grade: "Now you can see more covers at once and check your progress on each show.",
      },
    },
    gallery: "Inside SeriesTrend",
    previous: "Previous screen", next: "Next screen", close: "Close", zoom: "Enlarge",
    screens: {
      home: ["Top 5", "See what’s trending today or this week, with ratings and streaming options in your region."],
      rank: ["Trending", "Explore the top 10 and compare show popularity across streaming services."],
      recommendations: ["For You", "Find new shows based on what you’ve already watched."],
      wide: ["My List", "Check off episodes as you watch and pick up each show where you left off."],
      busca: ["Search", "Look up a show, browse upcoming premieres or see which episodes air today."],
      badges: ["Achievements", "Track your achievements and see where you stand in the monthly rankings."],
    },
    socialTitle: "What are your friends watching?",
    socialText: "See what’s on their lists, react to the episodes they’ve watched and send a recommendation straight to a friend.",
    socialMore: "Compare shows you have in common, follow the monthly rankings and unlock achievements.",
    questions: "Frequently asked questions",
    faq: [
      ["Can I watch shows in SeriesTrend?", "SeriesTrend shows you where to watch. Open the listed service to play an episode. Catalogs and subscriptions vary by platform and country."],
      ["Is the app free?", "Yes. SeriesTrend is free to download and use with ads. Premium includes full cast filmographies and, on Android, the option to back up and restore mood logs with Google Drive."],
      ["Which phones are supported?", "SeriesTrend works on iPhones running iOS 16.4 and up and on phones running Android 8.0 and up."],
      ["Can I bring my Trakt history?", "Yes. Connect your Trakt account in the app to sync your history, ratings and watchlist."],
      ["How do I see streaming options in another country?", "Tap the country code next to the streaming services and select the region you want to check."],
    ],
    start: "What are you watching tonight?",
    terms: "Terms of use", privacy: "Privacy", contact: "Contact",
  },
  es: {
    skip: "Saltar al contenido", menu: "Menú", language: "Idioma",
    home: "Inicio", features: "Funciones", social: "Comunidad", help: "Preguntas",
    download: "Descargar gratis", apple: "Descargar en", google: "Disponible en",
    title: "Tu próxima serie", highlight: "empieza aquí.",
    subtitle: "Descubre las tendencias, encuentra dónde ver tus series y sigue cada episodio con tus amigos.",
    tour: "Ver la app en acción", services: "Descubre dónde ver tus series",
    guide: {
      name: "Recorrido interactivo", back: "Volver", restart: "Reiniciar", done: "Tu lista en cuadrícula",
      layout: "Formato de las tarjetas", grid: "Cuadrícula",
      actions: {
        home: "Toca Buscar", busca: "Toca Tendencias", rank: "Abre Mi lista",
        wide: "Toca el icono de cuadrícula", op: "Elige Cuadrícula",
      },
      notes: {
        home: "El Top 5 muestra las series más populares. ¿Buscamos otras opciones?",
        busca: "Aquí están las sugerencias y los próximos estrenos. Ahora mira la clasificación.",
        rank: "Compara las series más populares y descubre dónde verlas.",
        wide: "Retoma cada serie donde la dejaste. Prueba otra vista de tu lista.",
        op: "Elige cómo organizar las portadas de las series que sigues.",
        grade: "Ahora puedes ver más portadas a la vez y consultar tu progreso en cada serie.",
      },
    },
    gallery: "Explora SeriesTrend",
    previous: "Pantalla anterior", next: "Pantalla siguiente", close: "Cerrar", zoom: "Ampliar",
    screens: {
      home: ["Top 5", "Consulta las series del día o de la semana con sus valoraciones y plataformas disponibles en tu región."],
      rank: ["Tendencias", "Explora el Top 10 y compara la popularidad de las series por plataforma."],
      recommendations: ["Para ti", "Descubre nuevas series a partir de las que ya has visto."],
      wide: ["Mi lista", "Marca episodios como vistos y retoma cada serie donde la dejaste."],
      busca: ["Buscar", "Busca una serie o consulta los próximos estrenos y los episodios del día."],
      badges: ["Logros", "Revisa tus logros y tu posición en la clasificación del mes."],
    },
    socialTitle: "¿Qué están viendo tus amigos?",
    socialText: "Descubre lo que guardan en sus listas, reacciona a los episodios que han visto y envíales recomendaciones.",
    socialMore: "Compara las series que tienen en común, sigue la clasificación mensual y desbloquea logros.",
    questions: "Preguntas frecuentes",
    faq: [
      ["¿Puedo ver series en SeriesTrend?", "SeriesTrend te indica dónde verlas. Abre el servicio indicado para reproducir un episodio. El catálogo y la suscripción dependen de la plataforma y del país."],
      ["¿La app es gratuita?", "Sí. Puedes descargar y usar SeriesTrend gratis con anuncios. Premium incluye la filmografía completa del reparto y, en Android, la opción de guardar y restaurar tus registros de estado de ánimo en Google Drive."],
      ["¿Qué teléfonos son compatibles?", "Necesitas iOS 16.4 o superior, o Android 8.0 o superior."],
      ["¿Puedo importar mi historial de Trakt?", "Sí. Conecta tu cuenta de Trakt para sincronizar el historial, las valoraciones y tu lista."],
      ["¿Cómo consulto las plataformas de otro país?", "Toca el código del país junto a las plataformas y selecciona la región que quieras consultar."],
    ],
    start: "¿Qué serie vas a ver hoy?",
    terms: "Términos de uso", privacy: "Privacidad", contact: "Contacto",
  },
  zh: {
    skip: "跳到主要內容", menu: "選單", language: "語言",
    home: "首頁", features: "功能", social: "社群", help: "常見問題",
    download: "免費下載", apple: "下載於", google: "立即下載",
    title: "下一部好劇，", highlight: "從這裡開始。",
    subtitle: "探索熱門影集、查詢觀看平台，和好友一起記錄每一集的進度。",
    tour: "瀏覽應用程式", services: "查詢串流平台",
    guide: {
      name: "互動導覽", back: "上一步", restart: "重新開始", done: "清單已切換到網格檢視",
      layout: "卡片布局", grid: "網格",
      actions: {
        home: "點選搜尋", busca: "點選趨勢", rank: "開啟我的清單",
        wide: "點選網格圖示", op: "選擇網格",
      },
      notes: {
        home: "熱門前五名讓你快速了解人氣影集。來看看還有哪些選擇吧。",
        busca: "這裡有推薦影集和即將首播的作品。接下來看看排行榜。",
        rank: "比較熱門影集並查看播放平台。",
        wide: "從上次的進度繼續追劇。試試其他清單顯示方式。",
        op: "選擇排列影集海報的方式。",
        grade: "現在你可以一次看到更多海報，也能查看每部影集的進度。",
      },
    },
    gallery: "探索 SeriesTrend",
    previous: "上一張", next: "下一張", close: "關閉", zoom: "放大",
    screens: {
      home: ["熱門前五名", "查看今日或本週熱門影集、評分，以及所在地區的串流平台。"],
      rank: ["趨勢", "探索前十名，並比較各平台的影集人氣。"],
      recommendations: ["為你推薦", "根據觀看紀錄，發現更多你可能喜歡的影集。"],
      wide: ["我的清單", "標記看過的集數，隨時從上次的進度接著看。"],
      busca: ["搜尋", "搜尋影集，查看即將首播的作品和今天更新的集數。"],
      badges: ["成就", "查看已解鎖的成就與本月排名。"],
    },
    socialTitle: "好友都在追什麼劇？",
    socialText: "看看好友的清單、回應他們的觀看動態，並直接推薦好劇給他們。",
    socialMore: "比較彼此看過的影集、追蹤每月排名並解鎖成就。",
    questions: "常見問題",
    faq: [
      ["可以在 SeriesTrend 觀看影集嗎？", "SeriesTrend 會顯示觀看平台。請前往該平台播放影集。片庫與訂閱方案依平台和國家而異。"],
      ["可以免費使用嗎？", "可以。SeriesTrend 可免費下載和使用，內含廣告。Premium 提供完整的演員作品列表，Android 使用者還能選擇透過 Google Drive 備份及還原心情記錄。"],
      ["支援哪些手機？", "需要 iOS 16.4 以上版本或 Android 8.0 以上版本。"],
      ["可以匯入 Trakt 的觀看紀錄嗎？", "可以。連結 Trakt 帳號即可同步觀看紀錄、評分和清單。"],
      ["如何查看其他國家的串流服務？", "點選串流服務旁的國家代碼，選擇想查詢的地區。"],
    ],
    start: "今天想看哪部影集？",
    terms: "使用條款", privacy: "隱私權", contact: "聯絡我們",
  },
};

export function landingMetadata(language: Language): Metadata {
  const { title, highlight, subtitle: description } = content[language];
  const { path, locale } = locales[language];
  const heading = `SeriesTrend — ${title} ${highlight}`;
  const images = ["/images/landing/share.jpg"];
  return {
    title: heading,
    description,
    alternates: pageAlternates("home", language === "zh" ? "zh-Hant" : language),
    openGraph: { title: heading, description, url: path, locale, siteName: "SeriesTrend", type: "website", images },
    twitter: { card: "summary_large_image", title: heading, description, images },
  };
}
