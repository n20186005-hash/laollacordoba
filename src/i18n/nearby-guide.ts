const guide = {
  es: {
    about: 'Sobre', responsibility: 'Administración local y consultas', aboutLink: 'Consultar la ficha del lugar',
    facts: 'Datos para la visita', region: 'Localidad', transport: 'Cómo llegar', route: 'Recorrido a pie',
    photo: 'Dónde sacar fotos', faq: 'Preguntas para planificar la visita', map: 'Ver el lugar en Google Maps',
    arrival: '¿Dónde conviene empezar?', directions: '¿Cómo encuentro el lugar en el mapa?',
    lookup: 'El enlace busca el nombre del lugar junto con su localidad. Compará el punto con el inicio del recorrido antes de salir.',
    questions: { interior: '¿Qué conviene saber sobre el acceso al interior?', terrain: '¿Cómo preparo el recorrido?', family: '¿Cómo organizo una visita corta?', combine: '¿Cómo encaja esta parada en el paseo?', water: '¿Qué hago si el agua está alta?' },
  },
  en: {
    about: 'About', responsibility: 'Local administration and visitor enquiries', aboutLink: 'Read the visitor information',
    facts: 'Visitor information', region: 'Locality', transport: 'Getting there', route: 'Walking route',
    photo: 'Where to take photos', faq: 'Questions to plan your visit', map: 'Find this place on Google Maps',
    arrival: 'Where should I start?', directions: 'How do I find the site on the map?',
    lookup: 'The map searches for the attraction by name and town. Compare the result with the starting point in the walking guide before setting out.',
    questions: { interior: 'What should I know about going inside?', terrain: 'How should I prepare for the route?', family: 'How do I plan a short visit?', combine: 'How does this stop fit into the walk?', water: 'What should I do if the water is high?' },
  },
  it: {
    about: 'Informazioni su', responsibility: 'Amministrazione locale e informazioni', aboutLink: 'Leggi la scheda di visita',
    facts: 'Informazioni per la visita', region: 'Località', transport: 'Come arrivare', route: 'Percorso a piedi',
    photo: 'Dove scattare le foto', faq: 'Domande per organizzare la visita', map: 'Cerca il luogo su Google Maps',
    arrival: 'Da dove conviene partire?', directions: 'Come trovo il luogo sulla mappa?',
    lookup: 'La mappa cerca il nome del luogo insieme alla località. Prima di partire, confronta il risultato con il punto di partenza indicato nel percorso.',
    questions: { interior: 'Che cosa devo sapere per visitare l’interno?', terrain: 'Come mi preparo per il percorso?', family: 'Come organizzo una visita breve?', combine: 'Come inserisco questa tappa nella passeggiata?', water: 'Cosa faccio se l’acqua è alta?' },
  },
  zh: {
    about: '关于', responsibility: '当地主管部门与游览咨询', aboutLink: '查看游览资料',
    facts: '游览基本信息', region: '所在地区', transport: '交通方式', route: '步行路线',
    photo: '拍摄机位', faq: '游览常见问题', map: '在 Google 地图查找景点',
    arrival: '到当地后从哪里开始？', directions: '如何在地图上找到这个景点？',
    lookup: '地图会同时搜索景点名称和所在地区。出发前可对照步行路线的起点，选择合适的进场位置。',
    questions: { interior: '参观室内需要注意什么？', terrain: '走这条路线要做哪些准备？', family: '怎么安排一次短程游览？', combine: '这一站可以怎样和沿途景点一起游览？', water: '水位上涨时怎么安排？' },
  },
} as const;

const destinations = {
  'La Cumbrecita': {
    authority: 'Comuna de La Cumbrecita',
    url: 'https://vecinos.lacumbrecita.gob.ar/comuna.html',
    transport: ['Dejá el auto en el acceso al pueblo peatonal. Desde la parada de llegada o el estacionamiento, seguí a pie hasta el punto de inicio indicado.', 'Leave your car at the entrance to the pedestrian village. From the arrival stop or car park, continue on foot to the starting point below.', 'Lascia l’auto all’ingresso del paese pedonale. Dalla fermata o dal parcheggio prosegui a piedi fino al punto di partenza indicato.', '开车到步行村入口后停车。从到达站点或停车场步行前往下文所列的起点。'],
  },
  'Los Reartes': {
    authority: 'Comuna de Los Reartes',
    url: 'https://losreartes.gob.ar/',
    transport: ['Desde La Cumbrecita, ubicá Los Reartes antes de elegir el acceso. La oficina de turismo y la costanera sirven como referencias para los paseos del centro y de ribera.', 'From La Cumbrecita, head to Los Reartes before choosing your access point. The visitor office and waterfront are useful landmarks for the town and riverside walks.', 'Da La Cumbrecita raggiungi Los Reartes prima di scegliere l’accesso. Ufficio turistico e lungofiume sono riferimenti per le passeggiate in centro e lungo il fiume.', '从 La Cumbrecita 先到 Los Reartes，再按景点选择入口。旅游办公室和滨河路可作为老城线路与河岸线路的地标。'],
  },
  'Villa General Belgrano': {
    authority: 'Municipalidad de Villa General Belgrano',
    url: 'https://villageneralbelgrano.gob.ar/',
    transport: ['Llegá a Villa General Belgrano por la RP 5. Para el centro, orientate por Julio A. Roca. Para los senderos serranos, seguí el acceso indicado en cada recorrido.', 'Reach Villa General Belgrano via RP 5. Use Julio A. Roca to orient yourself downtown. For hillside trails, follow the access point given in the walking guide.', 'Arriva a Villa General Belgrano dalla RP 5. In centro orientati con Julio A. Roca. Per i sentieri di montagna segui l’accesso indicato nel percorso.', '经 5 号省道到 Villa General Belgrano。镇中心可按 Julio A. Roca 大街辨认方向，山地步道则按各页所列入口进场。'],
  },
  'Santa Rosa de Calamuchita': {
    authority: 'Municipalidad de Santa Rosa de Calamuchita',
    url: 'https://turismo.santarosamuni.com/',
    transport: ['Desde la RP 5, entrá a Santa Rosa de Calamuchita. La oficina céntrica de informes está en Córdoba 144. Usá el acceso indicado abajo para el último tramo.', 'Enter Santa Rosa de Calamuchita from RP 5. The central visitor office is at Córdoba 144. Follow the access described below for the last leg.', 'Entra a Santa Rosa de Calamuchita dalla RP 5. L’ufficio informazioni del centro è in Córdoba 144. Per l’ultimo tratto segui l’accesso indicato sotto.', '从 5 号省道进入 Santa Rosa de Calamuchita。镇中心游客咨询处位于 Córdoba 144 号，最后一段按下文所列入口前往。'],
  },
} as const;

const management = {
  'pozo-verde': ['La Municipalidad de Villa General Belgrano presenta Pozo Verde como reserva natural municipal.', 'Villa General Belgrano identifies Pozo Verde as a municipal nature reserve.', 'Il Comune di Villa General Belgrano presenta Pozo Verde come riserva naturale comunale.', '贝尔格拉诺将军镇市政府将 Pozo Verde 列为市立自然保护区。'],
  'paseo-esculturas-los-reartes': ['La Comuna de Los Reartes presenta el paseo y su exposición en el predio comunal La Hondonada.', 'The Comuna de Los Reartes publishes visitor information for the sculpture walk, including its display at the La Hondonada community grounds.', 'La Comuna de Los Reartes presenta il percorso e l’esposizione nell’area comunale La Hondonada.', '洛斯雷亚尔特斯公社发布雕塑游览线路，并将 La Hondonada 公共场地列为展区之一。'],
  'torre-del-reloj-vgb': ['El ingreso a la torre se canaliza por la Oficina Municipal de Turismo, en Julio A. Roca 168.', 'Access to the tower is through the municipal Tourism Office at Julio A. Roca 168.', 'L’accesso alla torre avviene tramite l’ufficio turistico comunale in Julio A. Roca 168.', '钟楼经 Julio A. Roca 168 号的市立旅游办公室进入。'],
} as const;

export { destinations, guide, management };
