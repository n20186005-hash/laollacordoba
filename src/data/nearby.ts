type LocalizedText = readonly [string, string, string, string];

type Attraction = readonly [
  slug: string,
  name: string,
  photo: string,
  headings: LocalizedText,
  sections: readonly [background: LocalizedText, route: LocalizedText],
  location?: readonly [locality: string, source: string, tourismOffice: string],
];

export const nearbyAttractions: readonly Attraction[] = [
  [
    "capilla",
    "La Capilla",
    "rincon-capilla",
    [
      "La capilla de 1967",
      "The 1967 chapel",
      "La cappella del 1967",
      "1967 年小礼拜堂"
    ],
    [
      [
        "Helmut Cabjolsky diseñó este edificio para recibir a visitantes de todos los credos. La piedra y la madera de la zona forman parte del carácter de la capilla.",
        "Helmut Cabjolsky designed this building to welcome people of all faiths. Local stone and timber give the chapel its character.",
        "Helmut Cabjolsky progettò questo edificio per accogliere persone di ogni fede. Pietra e legno locali danno carattere alla cappella.",
        "赫尔穆特·卡布约尔斯基设计这座建筑，欢迎不同信仰的访客。礼拜堂的特色在于使用了当地石材和木材。"
      ],
      [
        "Subí por el sendero del casco histórico y las escaleras de piedra. Al llegar, mirá cómo el tejado se recorta entre los pinos. Si hay una ceremonia, recorré el exterior en silencio.",
        "Take the historic village trail and its stone steps. From outside, look for the roofline framed by the pines. If a service is underway, keep your visit to the grounds quiet.",
        "Segui il percorso del centro storico e sali i gradini di pietra. Dall’esterno osserva il profilo del tetto tra i pini. Durante una funzione visita l’esterno in silenzio.",
        "沿历史村落步道走过石阶。到达后，从外面观察松树之间的屋顶轮廓。遇上仪式时，安静地游览外部。"
      ]
    ]
  ],
  [
    "cascada",
    "La Cascada",
    "rincon-cascada",
    [
      "El salto del arroyo Almbach",
      "The waterfall on Almbach Creek",
      "La cascata del torrente Almbach",
      "阿尔姆巴赫溪瀑布"
    ],
    [
      [
        "El Almbach cae 14 metros en una quebrada. La vista desde el sendero deja apreciar el salto, la pared de roca y la poza al pie de la caída.",
        "Almbach Creek drops 14 metres into a ravine. The trail gives you a view of the falls, the rock face and the pool below.",
        "Il torrente Almbach compie un salto di 14 metri in una gola. Dal sentiero si vedono la cascata, la parete rocciosa e la pozza sottostante.",
        "阿尔姆巴赫溪从峡谷岩壁落下 14 米。站在步道上，可以同时看到瀑布、岩壁和下方的水潭。"
      ],
      [
        "Desde el inicio del sendero de La Cascada, la subida lleva unos 15 minutos según Turismo de La Cumbrecita. Usá calzado con agarre y tomá las fotos desde el camino, lejos de las piedras mojadas.",
        "La Cumbrecita Tourism puts the uphill walk from the waterfall trailhead at about 15 minutes. Wear shoes with grip and take your photos from the path, away from wet rocks.",
        "Secondo l’ufficio turistico locale, la salita dall’inizio del sentiero dura circa 15 minuti. Usa scarpe con buona aderenza e fotografa dal percorso, lontano dalle rocce bagnate.",
        "当地旅游办公室给出的步道口上坡时间约为 15 分钟。穿防滑鞋，在步道上取景，避开湿滑岩石。"
      ]
    ]
  ],
  [
    "bosque-abedules",
    "Bosquecito de Abedules",
    "rincon-abedules",
    [
      "Un paseo entre abedules",
      "A walk among birches",
      "Una passeggiata tra le betulle",
      "白桦林散步"
    ],
    [
      [
        "Buscá los troncos claros de los abedules. La corteza destaca contra la sombra del bosque y en otoño el follaje se convierte en el punto de atención.",
        "Look for the pale birch trunks. The bark stands out against the shaded woodland, and in autumn the leaves take centre stage.",
        "Cerca i tronchi chiari delle betulle. La corteccia spicca nel bosco in ombra e in autunno l’attenzione va alle foglie.",
        "找一找白桦树浅色的树干。树皮在林荫下格外显眼，到了秋天，树叶又成了主要看点。"
      ],
      [
        "Elegí este rincón para una pausa a pie. Para una foto con profundidad, encuadrá varios troncos desde el sendero y dejá libre el paso al resto de visitantes.",
        "Make this grove a stop on your walk. For depth in your photo, frame several trunks from the trail and leave room for other visitors to pass.",
        "Fermati nel boschetto durante la passeggiata. Per dare profondità alla foto, inquadra più tronchi dal sentiero e lascia libero il passaggio.",
        "把白桦林当作徒步途中的休息点。站在步道上把几层树干纳入画面，更有纵深，并给其他游客留出通行空间。"
      ]
    ]
  ],
  [
    "fuente",
    "La Fuente",
    "rincon-fuente",
    [
      "La fuente y la campana de los Cabjolsky",
      "The Cabjolsky fountain and bell",
      "La fontana e la campana dei Cabjolsky",
      "卡布约尔斯基家族的泉台与钟"
    ],
    [
      [
        "Helmut Cabjolsky construyó la fuente de madera coronada por una campana como regalo a su padre, fundador de La Cumbrecita.",
        "Helmut Cabjolsky built the wooden fountain and its bell as a gift to his father, the founder of La Cumbrecita.",
        "Helmut Cabjolsky costruì la fontana di legno sormontata da una campana come dono per il padre, fondatore di La Cumbrecita.",
        "赫尔穆特·卡布约尔斯基制作了这座带钟的木制泉台，送给创立 La Cumbrecita 的父亲。"
      ],
      [
        "Incluí el Paseo de la Fuente en el circuito histórico a pie. Mirá primero la silueta de la campana y la estructura de madera. Después seguí hacia las escaleras de piedra si vas a la capilla.",
        "Include Paseo de la Fuente on your historic village walk. Take in the outline of the bell and the timber structure, then continue to the stone steps if you are heading to the chapel.",
        "Inserisci il Paseo de la Fuente nell’itinerario storico a piedi. Osserva il profilo della campana e la struttura lignea, poi prosegui verso i gradini di pietra per raggiungere la cappella.",
        "沿历史步行环线经过泉台步道。先看钟的轮廓和木结构，要去礼拜堂的话，再沿石阶继续。"
      ]
    ]
  ],
  [
    "plaza-pioneros",
    "Plaza de los Pioneros",
    "rincon-pioneros",
    [
      "La memoria de los primeros pobladores",
      "Remembering the first settlers",
      "In memoria dei primi abitanti",
      "纪念最早的定居者"
    ],
    [
      [
        "La plaza recuerda a quienes abrieron el acceso a La Cumbrecita y comenzaron a forestar el poblado. Es un punto para entender cómo se formó el entorno actual.",
        "The square honours the people who opened the road to La Cumbrecita and began planting its woodland. It offers a starting point for understanding how the village landscape took shape.",
        "La piazza ricorda chi aprì la via di accesso a La Cumbrecita e iniziò a piantare alberi. È un punto di partenza per capire come si è formato il paesaggio del paese.",
        "广场纪念打开进村道路、着手植树造林的早期定居者。这里也是了解今天村落景观如何形成的起点。"
      ],
      [
        "Hacé la parada durante el paseo por el pueblo peatonal. Dedicá unos minutos a mirar la plaza y su arbolado antes de seguir hacia el circuito histórico.",
        "Stop here on your walk through the pedestrian village. Spend a few minutes looking at the square and its trees before continuing to the historic circuit.",
        "Fermati durante la passeggiata nel paese pedonale. Dedica qualche minuto alla piazza e ai suoi alberi prima di proseguire verso il circuito storico.",
        "走访步行村时，可以在这里停留几分钟，看看广场和周围的树林，再继续走历史环线。"
      ]
    ]
  ],
  [
    "puente-ingreso",
    "Puente de Ingreso",
    "rincon-puente",
    [
      "La entrada al pueblo peatonal",
      "The entrance to the pedestrian village",
      "L’ingresso al paese pedonale",
      "步行村入口木桥"
    ],
    [
      [
        "Este puente de madera marca el acceso a La Cumbrecita. Fue el primero de varios puentes construidos por Helmut Cabjolsky en el pueblo.",
        "This wooden bridge marks the entrance to La Cumbrecita. It was the first of several village bridges built by Helmut Cabjolsky.",
        "Questo ponte di legno segna l’ingresso a La Cumbrecita. Fu il primo dei ponti costruiti in paese da Helmut Cabjolsky.",
        "这座木桥标志着 La Cumbrecita 的入口，是赫尔穆特·卡布约尔斯基在村中建造的多座桥梁中的第一座。"
      ],
      [
        "Dejá el auto en el estacionamiento de ingreso y cruzá a pie hacia el centro. Para fotografiar la estructura, elegí un punto de paso amplio y evitá detenerte en el centro del puente.",
        "Leave your car at the entrance car park and cross on foot into the village. Photograph the structure from a wider spot where you can stand without blocking the crossing.",
        "Lascia l’auto al parcheggio d’ingresso e attraversa a piedi verso il paese. Fotografa la struttura da uno spazio ampio, senza bloccare il passaggio.",
        "把车停在入口停车场，步行过桥进村。拍桥体时找一处宽敞的位置，给过桥的游客留出通道。"
      ]
    ]
  ],
  [
    "cerro-wank",
    "Cerro Wank",
    "rincon-wank",
    [
      "Trekking a la cumbre de 1.715 m",
      "Hike to the 1,715 m summit",
      "Trekking alla vetta di 1.715 m",
      "徒步登上海拔 1715 米的山顶"
    ],
    [
      [
        "La subida pasa del bosque cerrado a una cumbre abierta sobre el pueblo. Desde arriba se distinguen las Sierras Grandes y distintos sectores del Valle de Calamuchita.",
        "The climb leaves dense woodland for an open summit above the village, with views of the Sierras Grandes and the Calamuchita Valley.",
        "La salita esce dal bosco fitto e raggiunge una cima aperta sopra il paese, con vista sulle Sierras Grandes e sulla valle di Calamuchita.",
        "上坡路线从密林进入开阔山顶，可以俯瞰村庄、谢拉斯格兰德斯山脉与卡拉穆奇塔山谷。"
      ],
      [
        "Desde el pueblo, cruzá la pasarela de madera sobre el Almbach frente a la confitería Liesbeth. Seguí el ascenso empinado por el bosque, hacé la pausa de fotos en la cima y bajá por el mismo sendero. Llevá agua y calzado con agarre.",
        "From the village, cross the wooden footbridge over Almbach Creek opposite Confitería Liesbeth. Follow the steep woodland climb, stop for photos at the summit and return on the same path. Bring water and shoes with grip.",
        "Dal paese attraversa la passerella di legno sull’Almbach di fronte alla Confitería Liesbeth. Segui la ripida salita nel bosco, fermati in vetta per le foto e scendi dallo stesso sentiero. Porta acqua e scarpe con buona aderenza.",
        "从村内 Liesbeth 咖啡馆对面的木栈桥跨过阿尔姆巴赫溪，沿林中陡坡上行，在山顶停留拍照，再沿原路下山。带水并穿防滑鞋。"
      ]
    ]
  ],
  [
    "camino-bosque",
    "Camino del Bosque",
    "rincon-bosque-pinos",
    [
      "Por el bosque hasta La Capilla",
      "Through the forest to La Capilla",
      "Nel bosco fino alla cappella",
      "穿过针叶林走到礼拜堂"
    ],
    [
      [
        "El vivero abierto en 1935 dio origen a buena parte de los árboles de esta ladera. Bajo los cedros y cipreses, la sombra y las vertientes favorecen el crecimiento de helechos.",
        "A nursery established in 1935 supplied many of the trees on this slope. Shade and natural springs help ferns thrive beneath the cedars and cypresses.",
        "Un vivaio aperto nel 1935 fornì molti degli alberi di questo pendio. L’ombra e le sorgenti favoriscono la crescita delle felci sotto cedri e cipressi.",
        "这片山坡的许多树木来自 1935 年建立的苗圃。雪松和柏树遮荫，天然泉水也让林下的蕨类茂盛生长。"
      ],
      [
        "Seguí el sendero del casco histórico hacia La Capilla. El tramo del bosque, de unos 300 metros, recorre la ladera y termina junto a la capilla. Para fotografiar los troncos y helechos, elegí un ensanche del camino.",
        "Follow the historic village trail towards La Capilla. The woodland stretch runs about 300 metres along the slope and ends at the chapel. Use a wider spot on the path for photos of the trunks and ferns.",
        "Segui il sentiero del centro storico verso la cappella. Il tratto nel bosco percorre circa 300 metri lungo il pendio e termina accanto alla cappella. Fotografa tronchi e felci da un punto largo del sentiero.",
        "沿历史村落步道往礼拜堂走。林中路段约 300 米，沿山坡延伸至礼拜堂。找一处较宽的路段拍树干与蕨类。"
      ]
    ]
  ],
  [
    "calle-oscura",
    "Calle Oscura",
    "rincon-calle-oscura",
    [
      "Pinos y primeras casas del pueblo",
      "Pines and early village houses",
      "Pini e prime case del paese",
      "松树荫下的早期村屋"
    ],
    [
      [
        "Las ramas de los pinos cubren el camino como un túnel. Por debajo de la calle queda Carpe Diem, una de las primeras viviendas del pueblo. Frente a ella funcionó el primer vivero, creado en 1935.",
        "Pine branches arc over the lane like a tunnel. Below the road stands Carpe Diem, one of the village’s earliest homes. The first nursery operated across from it from 1935.",
        "I rami dei pini formano una galleria sopra la strada. Più in basso sorge Carpe Diem, una delle prime case del paese. Di fronte si trovava il primo vivaio, creato nel 1935.",
        "松树枝在路上交叠成林荫拱廊。低于路面的 Carpe Diem 是村里最早的住宅之一，1935 年建立的首个苗圃就在它对面。"
      ],
      [
        "Tomá el camino bajo del circuito histórico al volver de La Olla. Desde la calle se ven la acequia, el muro de piedra y las raíces expuestas. Quedate en el paso público para observar la vivienda y fotografiar el túnel de ramas.",
        "Take the lower path of the historic circuit on your way back from La Olla. From the lane, look for the water channel, stone wall and exposed roots. Stay on the public path when viewing the house or framing the canopy.",
        "Al ritorno da La Olla, segui il tratto basso del circuito storico. Dalla strada si vedono il canale, il muro in pietra e le radici affioranti. Rimani sul passaggio pubblico per guardare la casa e fotografare la volta di rami.",
        "从 La Olla 回程时走历史环线的低处步道。在路边可以看到水渠、石墙和露出地面的树根。观察村屋和拍摄树冠时留在公共道路上。"
      ]
    ]
  ],
  [
    "capilla-inmaculada-los-reartes",
    "Capilla Inmaculada Concepción",
    "https://www.losreartes.gob.ar/images/atractivos/capilla06.jpg",
    [
      "Adobe y tejas en el casco histórico",
      "Adobe and roof tiles in the historic centre",
      "Adobe e tegole nel centro storico",
      "老城里的土坯砖与瓦屋顶"
    ],
    [
      [
        "En 1815 se decidió construir esta capilla en el predio de Francisco Romo. Los feligreses levantaron el edificio con adobe crudo y tejas coloniales. La imagen de la Inmaculada Concepción es una de sus piezas destacadas.",
        "In 1815, the community decided to build this chapel on Francisco Romo’s land. Parishioners built it with unfired adobe and colonial roof tiles. The image of the Immaculate Conception is one of its notable features.",
        "Nel 1815 si decise di costruire la cappella sul terreno di Francisco Romo. I fedeli usarono adobe crudo e tegole coloniali. Tra gli elementi di rilievo c’è l’immagine dell’Immacolata Concezione.",
        "1815 年，当地决定在弗朗西斯科·罗莫的土地上建礼拜堂。信众用生土坯和殖民时期样式的瓦片修建，堂内的圣母无原罪像是主要看点之一。"
      ],
      [
        "Desde la Costanera Raúl Alfonsín, seguí el circuito histórico hacia la capilla. Mirá la fachada y las tejas desde la calle. Continuá a pie entre las casonas de adobe hasta la Pulpería Don Segundo Sombra.",
        "From Costanera Raúl Alfonsín, follow the historic circuit to the chapel. View the façade and roof tiles from the street, then continue past the adobe houses to Pulpería Don Segundo Sombra.",
        "Dalla Costanera Raúl Alfonsín segui il circuito storico fino alla cappella. Guarda facciata e tegole dalla strada, poi prosegui tra le case in adobe fino alla Pulpería Don Segundo Sombra.",
        "从劳尔·阿方辛滨河路沿历史环线走到礼拜堂，在街上看立面和屋瓦，再穿过土坯老宅走到 Don Segundo Sombra 老商铺。"
      ]
    ],
    [
      "Los Reartes",
      "https://www.losreartes.gob.ar/capilla.html",
      "https://www.losreartes.gob.ar/"
    ]
  ],
  [
    "pozo-verde",
    "Reserva Natural Municipal Pozo Verde",
    "https://villageneralbelgrano.gob.ar/wp-content/uploads/2020/11/circuitos-pozoverde4.jpg",
    [
      "Sendero de arroyo en las Sierras Chicas",
      "Creekside trail in the Sierras Chicas",
      "Sentiero lungo il torrente nelle Sierras Chicas",
      "谢拉斯奇卡斯山间溪畔步道"
    ],
    [
      [
        "La primera parada de esta reserva municipal es una pequeña poza entre vegetación serrana. El itinerario puede continuar por la quebrada hacia Cerro Mirador, donde cambia la vista del arroyo por una panorámica del pueblo.",
        "The first stop in this municipal reserve is a small pool among native hillside vegetation. Continue through the ravine towards Cerro Mirador for a view of the village.",
        "La prima tappa della riserva comunale è una piccola pozza tra la vegetazione montana. Si può proseguire nella gola verso il Cerro Mirador, con vista sul paese.",
        "这座市立自然保护区的第一站是山地植被环绕的小水潭。继续沿峡谷前往 Cerro Mirador，视野从溪边转为小镇全景。"
      ],
      [
        "Desde la RP 5, buscá el acceso al norte de Villa General Belgrano y seguí el camino de tierra hasta el estacionamiento. Alcanzás la poza en unos 15 minutos por la senda junto al agua. Para una salida corta, regresá desde la poza.",
        "From RP 5, look for the entrance north of Villa General Belgrano and take the dirt road to the car park. Allow about 15 minutes to reach the pool via the creekside path. Turn back at the pool for a shorter visit.",
        "Dalla RP 5 cerca l’accesso a nord di Villa General Belgrano e segui la strada sterrata fino al parcheggio. La pozza si raggiunge in circa 15 minuti lungo il torrente. Per un giro breve torna indietro dalla pozza.",
        "从 5 号省道找贝尔格拉诺将军镇以北的入口，沿土路到停车场。沿溪走约 15 分钟到水潭，短程游览可在这里折返。"
      ]
    ],
    [
      "Villa General Belgrano",
      "https://villageneralbelgrano.gob.ar/pozo-verde-y-quebrada-de-la-zarzamora/",
      "https://villageneralbelgrano.gob.ar/"
    ]
  ],
  [
    "reserva-la-cascada-santa-rosa",
    "Reserva Natural La Cascada",
    "https://cordobaturismo.gov.ar/wp-content/uploads/2021/08/DSC8237.jpg",
    [
      "El sendero del arroyo Loyola",
      "The Loyola Creek trail",
      "Il sentiero del torrente Loyola",
      "洛约拉溪步道"
    ],
    [
      [
        "El arroyo Loyola atraviesa el bosque serrano de esta reserva. El sendero pasa entre molles y espinillos hasta una caída de unos seis metros.",
        "Loyola Creek runs through this reserve’s native hillside woodland. The trail passes molle and espinillo trees on its way to a waterfall about six metres high.",
        "Il torrente Loyola attraversa il bosco autoctono della riserva. Il sentiero passa tra molle ed espinillo e raggiunge una cascata alta circa sei metri.",
        "洛约拉溪穿过保护区的原生山林。步道经过莫列树和金合欢类灌木，通向约六米高的瀑布。"
      ],
      [
        "Entrá por la RP 5 cerca de la rotonda de Santa Rosa y pasá por el registro de ingreso. El sendero de 1,6 km señaliza sus postas. En la séptima podés elegir el circuito alto o el bajo. Ambos llegan al salto y hay cruces de arroyo, así que consultá el estado del acceso antes de salir.",
        "Enter from RP 5 near the Santa Rosa roundabout and stop at the registration point. The 1.6 km trail has numbered markers. At marker seven choose the upper or lower route. Both reach the waterfall and involve creek crossings, so ask about access before setting out.",
        "Entra dalla RP 5 vicino alla rotatoria di Santa Rosa e passa dal punto di registrazione. Il sentiero di 1,6 km ha tappe numerate. Alla settima scegli il percorso alto o basso. Entrambi arrivano alla cascata e comportano attraversamenti del torrente: informati sull’accesso prima di partire.",
        "从圣罗莎环岛附近的 5 号省道进场，先到入口登记。1.6 公里步道设有编号路标，第七处可选高线或低线。两线都到瀑布，途中需过溪，出发前先向景区问清通行情况。"
      ]
    ],
    [
      "Santa Rosa de Calamuchita",
      "https://cordobaturismo.gov.ar/experiencias/santa-rosa-de-calamuchita-la-cascada/",
      "https://turismo.santarosamuni.com/"
    ]
  ]
];

export function attractionLocality(attraction: Attraction) {
  return attraction[5]?.[0] ?? 'La Cumbrecita';
}
