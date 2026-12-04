type Entry = readonly [kind: 'trail' | 'river' | 'street' | 'chapel' | 'exterior' | 'tower' | 'reserve' | 'shop', landmark: string];

export const planning: Readonly<Record<string, Entry>> = {
  capilla: ['chapel', 'Sendero Casco Histórico · La Capilla'],
  cascada: ['trail', 'Sendero La Cascada · arroyo Almbach'],
  'bosque-abedules': ['trail', 'Bosquecito de Abedules'],
  fuente: ['street', 'Paseo de la Fuente · Sendero Casco Histórico'],
  'plaza-pioneros': ['street', 'Plaza de los Pioneros · Casco Histórico'],
  'puente-ingreso': ['street', 'Puente de Ingreso · Río del Medio'],
  'cerro-wank': ['trail', 'Confitería Liesbeth · pasarela del Almbach'],
  'camino-bosque': ['trail', 'Sendero Casco Histórico · La Capilla'],
  'calle-oscura': ['exterior', 'Calle Oscura · Carpe Diem'],
  'capilla-inmaculada-los-reartes': ['chapel', 'Casco Histórico · Costanera Raúl Alfonsín'],
  'pozo-verde': ['reserve', 'RP 5 · Pozo Verde'],
  'reserva-la-cascada-santa-rosa': ['reserve', 'RP 5 · acceso a Reserva La Cascada'],
  'bosque-bajo': ['trail', 'Sendero Casco Histórico · Hotel Cumbrecita'],
  pampita: ['trail', 'La Pampita · acceso a La Cumbrecita'],
  'rio-medio': ['river', 'Río del Medio · Puente de Ingreso'],
  castillo: ['exterior', 'Sendero Casco Histórico · Calle Oscura'],
  'mirador-del-filo': ['trail', 'Sendero La Reserva · estacionamiento superior'],
  'cristo-chico': ['trail', 'Sendero Casco Histórico · Puente de Ingreso'],
  'lago-de-los-patos': ['river', 'Lago de los Patos · plano de La Cumbrecita'],
  'sendero-yucac': ['river', 'Sendero Yucac · río Los Reartes'],
  'sendero-ibachume': ['trail', 'Sendero Ibachume · río Los Reartes'],
  'paseo-esculturas-los-reartes': ['street', 'RP S271 y Anacleto Menvielle · La Hondonada'],
  'huella-comechingon': ['river', 'La Isla · El Vado · La Curva · La Toma'],
  'pulperia-don-segundo-sombra': ['shop', 'Pulpería Don Segundo Sombra · Casco Histórico'],
  'cerro-de-la-virgen': ['trail', 'RP 5 · km 79'],
  'paseo-de-los-arroyos': ['trail', 'Av. Julio A. Roca · Av. San Martín'],
  'torre-del-reloj-vgb': ['tower', 'Av. Julio A. Roca 168'],
  'puente-colgante-santa-rosa': ['street', 'Puente Colgante · Costanera'],
  'balneario-santa-rita': ['river', 'Puente de Hierro · Balneario Santa Rita'],
  'capilla-vieja-santa-rosa': ['chapel', 'Capilla Vieja · Casco Histórico'],
  'calicanto-jesuita': ['trail', 'Camino a Amboy · Arroyo Seco'],
};

export const visitTerms: Readonly<Record<string, {
  hours?: readonly [string, string, string, string];
  fee?: readonly [string, string, string, string];
  source: string;
}>> = {
  'torre-del-reloj-vgb': {
    hours: ['Abre todos los días por la Oficina de Informes Turísticos.', 'Open daily through the Tourism Information Office.', 'Aperta ogni giorno con accesso dall’ufficio di informazioni turistiche.', '每日开放，经游客咨询办公室进入。'],
    source: 'https://villageneralbelgrano.gob.ar/la-torre-del-reloj-simbolo-vgb-visitar/',
  },
  'sendero-yucac': {
    hours: ['El sendero cierra cuando crece el río.', 'The trail closes when the river is high.', 'Il sentiero chiude quando il fiume è in piena.', '河水上涨时步道关闭。'],
    source: 'https://losreartes.gob.ar/senderoyucac.html',
  },
  'balneario-santa-rita': {
    source: 'https://cordobaturismo.gov.ar/experiencias/rincones-refrescantes-de-santa-rosa-de-calamuchita/',
  },
};

export const routeFacts: Readonly<Record<string, readonly [string, string, string, string]>> = {
  capilla: ['Construida en 1967', 'Built in 1967', 'Costruita nel 1967', '建于 1967 年'],
  cascada: ['Salto de 14 m en el Almbach', '14 m drop on Almbach Creek', 'Salto di 14 m sull’Almbach', '阿尔姆巴赫溪上落差 14 米的瀑布'],
  'camino-bosque': ['Tramo forestal de unos 300 m', 'About 300 m through woodland', 'Circa 300 m nel bosco', '森林路段约 300 米'],
  'capilla-inmaculada-los-reartes': ['Construcción acordada en 1815', 'Construction agreed in 1815', 'Costruzione deliberata nel 1815', '1815 年决定兴建'],
  'pozo-verde': ['Unos 15 min a pie hasta la poza', 'Around 15 min on foot to the pool', 'Circa 15 minuti a piedi fino alla pozza', '从停车处步行约 15 分钟到水潭'],
  'reserva-la-cascada-santa-rosa': ['Sendero de 1,6 km con cruces de arroyo', '1.6 km trail with creek crossings', 'Sentiero di 1,6 km con guadi', '1.6 公里步道，途中需要过溪'],
  pampita: ['Unos 900 m desde la salida del pueblo', 'About 900 m from the village exit', 'Circa 900 m dall’uscita del paese', '距村口约 900 米'],
  'sendero-yucac': ['Unos 45 min ida y vuelta', 'Around 45 min round trip', 'Circa 45 minuti tra andata e ritorno', '步行往返约 45 分钟'],
  'sendero-ibachume': ['Unos 6 km ida y vuelta', 'Around 6 km round trip', 'Circa 6 km tra andata e ritorno', '步行往返约 6 公里'],
  'paseo-esculturas-los-reartes': ['Dos sectores de exposición', 'Two exhibition areas', 'Due aree espositive', '设有两处展区'],
  'pulperia-don-segundo-sombra': ['El local abrió en 1929', 'The original shop opened in 1929', 'Il locale originario aprì nel 1929', '老铺前身于 1929 年开业'],
  'torre-del-reloj-vgb': ['Mirador de 23 m y 98 escalones', '23 m lookout, reached by 98 steps', 'Belvedere a 23 m con 98 gradini', '观景层高 23 米，需走 98 级台阶'],
  'calicanto-jesuita': ['A unos 4 km del centro de Santa Rosa', 'About 4 km from central Santa Rosa', 'A circa 4 km dal centro di Santa Rosa', '距 Santa Rosa 镇中心约 4 公里'],
};

export const routeStepOverrides = {
  'torre-del-reloj-vgb': {
    es: ['Entrá por la Oficina de Turismo en Julio A. Roca 168.', 'Consultá allí el ingreso a la torre.', 'Subí los 98 escalones en caracol hasta el mirador.'],
    en: ['Enter through the Tourism Office at Julio A. Roca 168.', 'Ask there about admission to the tower.', 'Take the 98-step spiral staircase to the lookout.'],
    it: ['Entra dall’ufficio turistico in Julio A. Roca 168.', 'Chiedi lì come accedere alla torre.', 'Sali i 98 gradini a chiocciola fino al belvedere.'],
    zh: ['前往 Julio A. Roca 168 号旅游办公室。', '向工作人员询问登楼安排。', '沿 98 级螺旋楼梯走到观景层。'],
  },
  'capilla-inmaculada-los-reartes': {
    zh: ['从劳尔·阿方辛滨河路沿历史环线步行至礼拜堂。', '在街上看立面和瓦屋顶。', '穿过土坯老宅街区，走到 Don Segundo Sombra 老商铺。'],
  },
  'plaza-pioneros': {
    zh: ['走进步行村，沿历史环线前往广场。', '停留几分钟，观察广场与周围树木。', '离开广场后沿历史环线继续游览。'],
  },
} as const;

export const factLabel = { es: 'Dato destacado', en: 'At a glance', it: 'Dato principale', zh: '游览要点' } as const;

export const localizedLandmarks: Readonly<Record<string, readonly [string, string, string]>> = {
  cascada: ['La Cascada trail · Almbach Creek', 'Sentiero La Cascada · torrente Almbach', 'La Cascada 步道 · 阿尔姆巴赫溪'],
  'cerro-wank': ['Confitería Liesbeth · Almbach footbridge', 'Confitería Liesbeth · passerella sull’Almbach', 'Liesbeth 咖啡馆 · 阿尔姆巴赫溪木栈桥'],
  'reserva-la-cascada-santa-rosa': ['RP 5 · La Cascada reserve entrance', 'RP 5 · ingresso della riserva La Cascada', '5 号省道 · La Cascada 保护区入口'],
  pampita: ['La Pampita · La Cumbrecita road entrance', 'La Pampita · accesso stradale di La Cumbrecita', 'La Pampita · La Cumbrecita 公路入口'],
  'mirador-del-filo': ['La Reserva trail · upper car park', 'Sentiero La Reserva · parcheggio superiore', 'La Reserva 步道 · 上方停车场'],
  'lago-de-los-patos': ['Lago de los Patos · La Cumbrecita village map', 'Lago de los Patos · mappa di La Cumbrecita', 'Lago de los Patos · La Cumbrecita 村落地图'],
  'sendero-yucac': ['Sendero Yucac · Los Reartes River', 'Sendero Yucac · fiume Los Reartes', 'Yucac 步道 · 洛斯雷亚尔特斯河'],
  'sendero-ibachume': ['Sendero Ibachume · Los Reartes River', 'Sendero Ibachume · fiume Los Reartes', 'Ibachume 步道 · 洛斯雷亚尔特斯河'],
  'paseo-esculturas-los-reartes': ['RP S271 and Anacleto Menvielle · La Hondonada', 'RP S271 e Anacleto Menvielle · La Hondonada', 'S271 公路与 Anacleto Menvielle 街交会处 · La Hondonada'],
  'calicanto-jesuita': ['Road to Amboy · Arroyo Seco', 'Strada per Amboy · Arroyo Seco', '通往 Amboy 的道路 · 阿罗约塞科溪'],
};
