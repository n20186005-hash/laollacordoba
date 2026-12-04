type LocalizedText = readonly [string, string, string, string];

type Attraction = readonly [
  slug: string,
  name: string,
  photo: string,
  headings: LocalizedText,
  sections: readonly [background: LocalizedText, route: LocalizedText],
  location?: readonly [locality: string, source: string, tourismOffice: string] | undefined,
  photoCredit?: readonly [name: string, url: string],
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
  ],
  [
    "bosque-bajo",
    "Bosquecito Bajo",
    "rincon-bosque-bajo",
    [
      "Helechos junto a la vertiente",
      "Ferns by the spring",
      "Felci lungo la sorgente",
      "泉水旁的蕨类林"
    ],
    [
      [
        "Una vertiente cruza el fondo del valle bajo una ladera cubierta de helechos. Mirá el contraste entre las hojas del suelo y el follaje de los árboles.",
        "A spring crosses the valley floor below a fern-covered slope. Look for the contrast between the undergrowth and the tree canopy.",
        "Una sorgente attraversa il fondovalle sotto un pendio di felci. Osserva il contrasto fra il sottobosco e le chiome.",
        "泉水从遍布蕨类的山坡下穿过谷底。沿路可观察林下叶片和树冠的层次。"
      ],
      [
        "Entrá por el circuito histórico. Seguí el cauce hasta el callejón que devuelve a la calle principal en la esquina del Hotel Cumbrecita. Fotografialo desde la senda.",
        "Enter from the historic circuit. Follow the stream to the lane that returns to the main street by Hotel Cumbrecita. Take photos from the path.",
        "Entra dal circuito storico. Segui il ruscello fino al vicolo che riporta alla via principale presso l’Hotel Cumbrecita. Fotografa dal sentiero.",
        "从历史环线进入，沿溪走到小巷，在 Hotel Cumbrecita 一角返回主街。拍摄时留在小径上。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/bosque-bajo.html",
      "https://www.lacumbrecita.gob.ar/"
    ]
  ],
  [
    "pampita",
    "La Pampita",
    "rincon-pampita",
    [
      "Pastizal abierto y vistas serranas",
      "Open grassland and mountain views",
      "Prateria aperta e panorama montano",
      "开阔草地与山景"
    ],
    [
      [
        "El pastizal y los bloques de roca muestran el paisaje que encontraron los primeros pobladores antes de la forestación.",
        "The grassland and boulders show what early settlers found before the village’s woods were planted.",
        "Prateria e massi mostrano il paesaggio che i primi abitanti trovarono prima della piantumazione dei boschi.",
        "山地草甸与巨石保留了早期定居者在植树造林之前见到的地貌。"
      ],
      [
        "Desde la salida del pueblo hacia la ruta, caminá unos 900 metros. Buscá un encuadre con las rocas en primer plano y las Sierras Grandes al fondo. Dejá espacio a caballos y rebaños.",
        "Walk about 900 metres from the village exit towards the road. Frame the boulders with the Sierras Grandes behind them. Give horses and livestock room.",
        "Dall’uscita del paese verso la strada cammina per circa 900 metri. Inquadra i massi con le Sierras Grandes sullo sfondo e lascia spazio agli animali.",
        "从村口朝公路方向走约 900 米。可用巨石作前景，把谢拉斯格兰德斯山脉纳入画面，并与马匹和牲畜保持距离。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/pampita.html",
      "https://www.lacumbrecita.gob.ar/"
    ]
  ],
  [
    "rio-medio",
    "Río del Medio",
    "rincon-rio-medio",
    [
      "Riberas del Río del Medio en el pueblo",
      "Village banks of the Río del Medio",
      "Le rive del Río del Medio in paese",
      "村内的中河河岸"
    ],
    [
      [
        "Al pasar por La Cumbrecita, el río recibe los arroyos Almbach y Wildbach. A un lado del puente hay playas y césped; al otro predominan las rocas y pozas.",
        "The Almbach and Wildbach streams join the river in La Cumbrecita. One side of the bridge has beaches and grass. On the other, rocks and pools dominate.",
        "A La Cumbrecita confluiscono nel fiume l’Almbach e il Wildbach. Da un lato del ponte ci sono spiaggette e prati, dall’altro rocce e pozze.",
        "阿尔姆巴赫溪与维尔德巴赫溪在村里汇入中河。入口桥一侧有浅滩和草地，另一侧则多岩石与水潭。"
      ],
      [
        "Usá el puente de ingreso para orientarte y elegí un sendero de ribera. Tomá fotos desde terreno firme y evitá cruzar el cauce con crecida.",
        "Use the entrance bridge to orient yourself and choose a riverside path. Photograph from firm ground and avoid crossing in high water.",
        "Orientati dal ponte d’ingresso e scegli un sentiero lungo la riva. Fotografa da terreno stabile ed evita di attraversare in piena.",
        "以入口木桥辨认方向，选择一条沿岸步道。在稳固地面取景，水位上涨时避免涉水。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/rio-medio.html",
      "https://www.lacumbrecita.gob.ar/"
    ]
  ],
  [
    "castillo",
    "El Castillo",
    "rincon-castillo",
    [
      "La casa de piedra y madera de Erwing Müller",
      "Erwing Müller’s stone-and-timber house",
      "La casa di pietra e legno di Erwing Müller",
      "埃尔温·米勒的石木住宅"
    ],
    [
      [
        "Erwing Müller y Rito Merlo levantaron esta vivienda a comienzos de los años cuarenta. Escudos y símbolos decoran la piedra y la carpintería.",
        "Erwing Müller and Rito Merlo built the house in the early 1940s. Carved shields and symbols decorate the stone and woodwork.",
        "Erwing Müller e Rito Merlo costruirono la casa nei primi anni Quaranta. Stemmi e simboli decorano la pietra e gli elementi in legno.",
        "埃尔温·米勒与里托·梅尔洛于 1940 年代初建造这所房屋，石材与木作上饰有盾徽和符号。"
      ],
      [
        "Buscá el edificio en el tramo bajo del regreso del casco histórico, después de Calle Oscura. Observá el exterior desde el camino público.",
        "Look for the house on the lower return leg of the historic circuit after Calle Oscura. View the exterior from the public path.",
        "Cerca la casa sul tratto basso di ritorno del circuito storico, dopo Calle Oscura. Osserva l’esterno dal percorso pubblico.",
        "走历史环线的低处回程路，经过 Calle Oscura 后留意这座房屋。从公共道路看外观。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/castillo.html",
      "https://www.lacumbrecita.gob.ar/"
    ]
  ],
  [
    "mirador-del-filo",
    "Mirador del Filo",
    "mirador-filo",
    [
      "Panorámica de la reserva natural",
      "A panorama of the nature reserve",
      "Panorama sulla riserva naturale",
      "俯瞰自然保护区"
    ],
    [
      [
        "El mirador es una de las paradas del Sendero La Reserva. Entre las retamas se abre la vista sobre la Reserva Natural de Usos Múltiples.",
        "This lookout is a stop on Sendero La Reserva. A break in the broom shrubs opens onto the multi-use nature reserve.",
        "Il belvedere è una tappa del Sendero La Reserva. Tra le ginestre si apre la vista sulla riserva naturale.",
        "观景台是 La Reserva 步道的停靠点之一。从金雀花灌丛之间可以望见多用途自然保护区。"
      ],
      [
        "Salí del estacionamiento superior del ingreso y seguí el sendero en bajada hacia Del Filo. Reservá energía para volver cuesta arriba y escogé una posición firme para la foto.",
        "Start at the upper entrance car park and follow the trail downhill towards Del Filo. Save energy for the climb back and take photos from firm footing.",
        "Parti dal parcheggio superiore d’ingresso e scendi verso Del Filo. Calcola la risalita al ritorno e fotografa da una posizione stabile.",
        "从村口上方停车场出发，沿下坡步道往 Del Filo。回程需要爬坡，拍照时选择站稳的位置。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://cordobaturismo.gov.ar/experiencias/la-cumbrecita-sendero-la-reserva/",
      "https://www.lacumbrecita.gob.ar/"
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/rincones.html"
    ]
  ],
  [
    "cristo-chico",
    "Mirador Cristo Chico",
    "cristo-chico",
    [
      "Una primera parada panorámica",
      "An early stop with a view",
      "Una prima sosta panoramica",
      "进村后的第一处观景停留"
    ],
    [
      [
        "El mirador queda en un desvío del circuito histórico cerca del acceso al pueblo. Es una pausa corta antes de seguir hacia la plaza y la capilla.",
        "The viewpoint sits on a spur off the historic circuit near the village entrance. It makes a short stop before the square and chapel.",
        "Il belvedere si trova su una deviazione del circuito storico vicino all’ingresso. È una breve tappa prima della piazza e della cappella.",
        "这座观景台位于村口附近、历史环线的支路上，适合作为前往广场和礼拜堂之前的短停。"
      ],
      [
        "Cruzá el puente de ingreso, seguí la calle principal unos metros y tomá el desvío a la izquierda. Volvé a la calle principal para continuar por el circuito.",
        "Cross the entrance bridge, follow the main street for a short distance, then take the left spur. Return to the main street for the rest of the circuit.",
        "Attraversa il ponte d’ingresso, segui per pochi metri la via principale e prendi la deviazione a sinistra. Torna sulla via principale per continuare il circuito.",
        "穿过入口桥，沿主街走一小段后向左转。看完沿支路回主街，再继续环线。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/sendero-casco-historico.html",
      "https://www.lacumbrecita.gob.ar/"
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/rincones.html"
    ]
  ],
  [
    "lago-de-los-patos",
    "Lago de los Patos",
    "lago-patos",
    [
      "Una pausa junto al agua y el bosque",
      "A quiet waterside stop",
      "Una sosta tra acqua e bosco",
      "林间水边的短停"
    ],
    [
      [
        "El plano comunal distingue este rincón junto al agua como Lago de los Patos. El cauce, las rocas y las ramas bajas dan contraste a las fotos desde la orilla.",
        "The village map marks this waterside spot as Lago de los Patos. From the bank, the stream, rocks and low branches give photos depth.",
        "Il paese indica questo angolo d’acqua sulla mappa come Lago de los Patos. Dalla riva, il corso d’acqua, le rocce e i rami bassi danno profondità alle foto.",
        "村里的地图把这处水边地点标作 Lago de los Patos。从岸边拍摄，流水、岩石和低垂树枝能给画面增加层次。"
      ],
      [
        "Localizá Lago de los Patos en el plano del pueblo antes de salir. Al llegar, hacé la parada en la orilla y buscá un encuadre desde terreno firme. Dejá espacio a las aves.",
        "Locate Lago de los Patos on the village map before you set out. Stop at the bank and take photos from solid ground. Give birds room.",
        "Individua Lago de los Patos sulla mappa del paese prima di partire. Fermati sulla riva e fotografa da terreno stabile. Lascia spazio agli uccelli.",
        "出发前在村落地图上找到 Lago de los Patos。到达后在岸边停留，从稳固地面取景，并给鸟类留出空间。"
      ]
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/docs/mapa-cumbrecita.pdf",
      "https://www.lacumbrecita.gob.ar/"
    ],
    [
      "La Cumbrecita",
      "https://www.lacumbrecita.gob.ar/rincones.html"
    ]
  ],
  [
    "sendero-yucac",
    "Sendero Yucac",
    "https://losreartes.gob.ar/images/actividades/yucac11b.jpg",
    [
      "Sendero de ribera hasta una poza",
      "Riverside trail to a pool",
      "Sentiero fluviale fino a una pozza",
      "沿河步行至天然水潭"
    ],
    [
      [
        "El sendero acompaña al río Los Reartes y termina cerca de una poza entre rocas. El recorrido local es de 1.600 metros y unos 45 minutos ida y vuelta.",
        "The path follows the Los Reartes River to a pool among rocks. The local trail is 1,600 metres and takes about 45 minutes round trip.",
        "Il sentiero segue il fiume Los Reartes fino a una pozza tra le rocce. Il percorso è di 1.600 metri, circa 45 minuti tra andata e ritorno.",
        "步道沿洛斯雷亚尔特斯河通往岩石间的水潭。当地旅游资料列出路程 1600 米，往返约 45 分钟。"
      ],
      [
        "Seguí la senda de ribera y evaluá el cruce antes de acercarte a la poza. El acceso cierra con el río crecido. Usá calzado con agarre y observá el agua desde tierra firme.",
        "Follow the riverbank and assess the crossing before approaching the pool. The trail closes in high water. Wear grippy shoes and watch from solid ground.",
        "Segui la riva e valuta l’attraversamento prima di avvicinarti alla pozza. Il sentiero chiude in piena. Usa scarpe aderenti e osserva l’acqua da terra stabile.",
        "沿河岸走，到涉水点先判断水势再决定是否接近水潭。河水上涨时步道关闭。穿防滑鞋，在稳固岸边观水。"
      ]
    ],
    [
      "Los Reartes",
      "https://losreartes.gob.ar/senderoyucac.html",
      "https://losreartes.gob.ar/"
    ]
  ],
  [
    "sendero-ibachume",
    "Sendero Ibachume",
    "https://losreartes.gob.ar/images/actividades/senderoibachume-1.jpg",
    [
      "Caminata a la confluencia de dos ríos",
      "A hike to the confluence of two rivers",
      "Camminata fino alla confluenza di due fiumi",
      "徒步到两河交汇处"
    ],
    [
      [
        "El sendero termina donde los ríos Los Reartes y del Medio se unen antes de alimentar el lago Los Molinos. En el trayecto se abren panorámicas hacia las Sierras Chicas.",
        "The trail ends where the Los Reartes and Río del Medio meet before feeding Lake Los Molinos. Along the way there are views towards the Sierras Chicas.",
        "Il sentiero termina dove i fiumi Los Reartes e del Medio si uniscono prima di alimentare il lago Los Molinos. Lungo il percorso si vedono le Sierras Chicas.",
        "步道终点是洛斯雷亚尔特斯河和中河汇合、注入洛斯莫利诺斯湖之前的交汇处。途中可眺望谢拉斯奇卡斯山脉。"
      ],
      [
        "Planificá unos seis kilómetros de ida y vuelta. Hacé las paradas en los miradores naturales y volvé por el sendero de ribera. Llevá agua para todo el recorrido.",
        "Plan on about six kilometres round trip. Stop at the natural viewpoints and return along the river path. Carry enough water for the whole walk.",
        "Prevedi circa sei chilometri tra andata e ritorno. Fermati ai punti panoramici naturali e rientra lungo il fiume. Porta acqua per tutto il percorso.",
        "预留约六公里的往返路程。可在天然观景点停留，再沿河岸原路返回，随身带够全程饮水。"
      ]
    ],
    [
      "Los Reartes",
      "https://losreartes.gob.ar/senderoibachume.html",
      "https://losreartes.gob.ar/"
    ]
  ],
  [
    "paseo-esculturas-los-reartes",
    "Paseo de las Esculturas",
    "https://losreartes.gob.ar/images/actividades/esculturas02.jpg",
    [
      "Esculturas con materiales recuperados",
      "Sculptures made from reclaimed materials",
      "Sculture con materiali di recupero",
      "用回收材料创作的雕塑"
    ],
    [
      [
        "El encuentro de escultores de Los Reartes transforma piezas de descarte en obras al aire libre. Observá cómo los artistas conservaron o cambiaron las formas de los objetos originales.",
        "The Los Reartes sculpture gathering turns discarded materials into outdoor artworks. Look at how artists kept or changed the shapes of the original objects.",
        "L’incontro di scultori di Los Reartes trasforma materiali scartati in opere all’aperto. Osserva come gli artisti conservano o modificano le forme degli oggetti originali.",
        "洛斯雷亚尔特斯的雕塑创作活动把废弃材料变成户外艺术品。可以看看艺术家在哪些地方保留了原物形状，又在哪些地方重新塑形。"
      ],
      [
        "Empezá junto a la Oficina de Turismo, en la S271 y Anacleto Menvielle. Para ver el segundo grupo de obras, buscá el predio comunal La Hondonada en el barrio El Vergel.",
        "Start by the Tourism Office at S271 and Anacleto Menvielle. For the second group of works, head to the La Hondonada community grounds in El Vergel.",
        "Parti dall’ufficio turistico all’incrocio tra S271 e Anacleto Menvielle. Il secondo gruppo di opere si trova nell’area comunale La Hondonada, a El Vergel.",
        "从 S271 公路与 Anacleto Menvielle 街交会处的旅游办公室旁开始。第二组作品在 El Vergel 街区的 La Hondonada 公共场地。"
      ]
    ],
    [
      "Los Reartes",
      "https://losreartes.gob.ar/paseoesculturas.html",
      "https://losreartes.gob.ar/"
    ]
  ],
  [
    "huella-comechingon",
    "Huella Comechingón",
    "https://losreartes.gob.ar/images/actividades/huellas02.jpg",
    [
      "Morteros tallados en la roca",
      "Mortars carved into bedrock",
      "Mortai scolpiti nella roccia",
      "原岩上凿出的石臼"
    ],
    [
      [
        "Los cuencos tallados en roca viva se usaban para triturar frutos y otros materiales. Son una huella visible de los pueblos originarios en las márgenes del río.",
        "The bowls cut into bedrock were used to grind fruit and other materials. They are visible traces of Indigenous communities along the river.",
        "Le cavità scavate nella roccia servivano a triturare frutti e altri materiali. Sono tracce visibili delle comunità indigene lungo il fiume.",
        "人们曾用凿在原岩上的凹槽研磨果实和其他材料。这些石臼是原住民在河岸留下的可见遗迹。"
      ],
      [
        "Elegí un tramo del circuito entre La Isla, El Vado, La Curva o La Toma con el plano turístico. Fotografialos sin tocar, llenar ni limpiar los huecos.",
        "Use the tourist map to choose a section at La Isla, El Vado, La Curva or La Toma. Photograph the depressions without touching, filling or cleaning them.",
        "Scegli con la mappa turistica un tratto a La Isla, El Vado, La Curva o La Toma. Fotografa le cavità senza toccarle, riempirle o pulirle.",
        "用旅游地图在 La Isla、El Vado、La Curva 和 La Toma 中选择一段。可以拍照，避免触碰、填塞或清理石臼。"
      ]
    ],
    [
      "Los Reartes",
      "https://losreartes.gob.ar/huellacomechingon.html",
      "https://losreartes.gob.ar/"
    ]
  ],
  [
    "pulperia-don-segundo-sombra",
    "Pulpería Don Segundo Sombra",
    "https://losreartes.gob.ar/images/atractivos/pulperia02.jpg",
    [
      "Un antiguo almacén de ramos generales",
      "A historic general store",
      "Un’antica bottega di paese",
      "历史悠久的乡村杂货铺"
    ],
    [
      [
        "El edificio empezó como bar en 1929. En 1962 tomó el nombre Don Segundo Sombra y combinó el almacén de ramos generales con el bar.",
        "The building opened as a bar in 1929. In 1962 it took the name Don Segundo Sombra and became a combined general store and bar.",
        "L’edificio nacque come bar nel 1929. Nel 1962 prese il nome Don Segundo Sombra, unendo la bottega di paese al bar.",
        "这栋建筑 1929 年开作酒吧，1962 年以 Don Segundo Sombra 为名，同时经营乡村杂货铺与酒吧。"
      ],
      [
        "Llegá a pie desde la Capilla Inmaculada Concepción. Mirá el frente desde la vereda y, si entrás, pedí permiso antes de fotografiar a los clientes o el interior.",
        "Walk from Capilla Inmaculada Concepción. Look at the frontage from the pavement and ask before photographing the interior or customers if you go in.",
        "Arriva a piedi dalla Cappella dell’Immacolata Concezione. Guarda la facciata dal marciapiede e chiedi prima di fotografare interni o clienti.",
        "从圣母无原罪礼拜堂步行前往。可在人行道上看店面，入内拍摄前先问店家，拍到顾客也应先征得同意。"
      ]
    ],
    [
      "Los Reartes",
      "https://losreartes.gob.ar/pulperia.html",
      "https://losreartes.gob.ar/"
    ]
  ],
  [
    "cerro-de-la-virgen",
    "Cerro de la Virgen y Pico Alemán",
    "https://villageneralbelgrano.gob.ar/wp-content/uploads/2020/11/circuitos-cerro-virgen.jpg",
    [
      "Ascenso con vistas al pueblo",
      "A climb above the town",
      "Salita panoramica sopra il paese",
      "爬坡俯瞰小镇"
    ],
    [
      [
        "El sendero sube por las Sierras Chicas hacia el Cerro de la Virgen y continúa al Pico Alemán. A medida que subís, el casco urbano y el valle aparecen debajo.",
        "The trail climbs into the Sierras Chicas to Cerro de la Virgen and continues to Pico Alemán. The town and valley open up below as you gain height.",
        "Il sentiero sale nelle Sierras Chicas al Cerro de la Virgen e prosegue al Pico Alemán. Salendo si vedono il paese e la valle.",
        "步道沿谢拉斯奇卡斯山脉上行，抵达圣母山后继续通向 Pico Alemán。随着海拔升高，小镇与山谷逐渐出现在脚下。"
      ],
      [
        "Buscá el portal sobre la RP 5 a la altura del km 79. Subí al Cerro de la Virgen y decidí allí si seguís al Pico Alemán. Llevá agua y calculá la bajada con luz.",
        "Find the gate on RP 5 around km 79. Climb Cerro de la Virgen and decide there whether to continue to Pico Alemán. Bring water and allow daylight for the descent.",
        "Cerca l’accesso sulla RP 5 al km 79. Sali al Cerro de la Virgen e decidi lì se proseguire al Pico Alemán. Porta acqua e scendi con la luce.",
        "在 5 号省道约 79 公里处找登山入口。先爬到圣母山，再决定是否继续去 Pico Alemán。带水并留出白天下山的时间。"
      ]
    ],
    [
      "Villa General Belgrano",
      "https://villageneralbelgrano.gob.ar/cerro-de-la-virgen-y-pico-aleman/",
      "https://villageneralbelgrano.gob.ar/"
    ]
  ],
  [
    "paseo-de-los-arroyos",
    "Paseo de los Arroyos",
    "https://villageneralbelgrano.gob.ar/wp-content/uploads/2020/11/paseo-arroyo-01.jpg",
    [
      "Un paseo sombreado cerca del centro",
      "A shaded walk near downtown",
      "Una passeggiata ombreggiata vicino al centro",
      "靠近镇中心的林荫溪畔路"
    ],
    [
      [
        "El paseo recorre los arroyos del pueblo en paralelo a la avenida principal. La sombra y el sonido del agua lo hacen una parada cómoda entre visitas del centro.",
        "The route follows the town’s creeks parallel to its main avenue. Shade and running water make it a pleasant break between downtown stops.",
        "Il percorso segue i torrenti del paese, parallelo alla via principale. Ombra e acqua corrente offrono una pausa tra le visite del centro.",
        "步道沿小镇溪流延伸，与主街大致平行。树荫和流水让这里适合安排在镇中心各个景点之间休息。"
      ],
      [
        "Desde Julio A. Roca o San Martín, buscá el acceso al paseo y caminá junto al agua. Podés volver al centro para almorzar o seguir observando aves desde la senda.",
        "From Julio A. Roca or San Martín, look for an entrance and walk beside the water. Return to town for lunch or stay on the path to watch birds.",
        "Da Julio A. Roca o San Martín cerca un accesso e cammina accanto all’acqua. Torna in centro per pranzo oppure osserva gli uccelli dal sentiero.",
        "从 Julio A. Roca 大街或 San Martín 大街找步道入口，沿水边走。之后可回镇中心吃午饭，或留在步道上观鸟。"
      ]
    ],
    [
      "Villa General Belgrano",
      "https://villageneralbelgrano.gob.ar/paseo-de-los-arroyos/",
      "https://villageneralbelgrano.gob.ar/"
    ]
  ],
  [
    "torre-del-reloj-vgb",
    "Torre del Reloj",
    "https://www.cadena3.com/admin/playerswf/fotos/ARCHI_618528.jpg",
    [
      "Una vista de 360 grados sobre los tejados",
      "A view over the rooftops in every direction",
      "Vista a tutto tondo sopra i tetti",
      "从钟楼环望小镇屋顶"
    ],
    [
      [
        "El mirador se eleva a 23 metros y permite distinguir las Sierras Chicas, el Cerro de la Virgen y los tejados del centro.",
        "The 23-metre lookout looks over the central rooftops towards the Sierras Chicas and Cerro de la Virgen.",
        "Il belvedere, a 23 metri, offre una vista sui tetti del centro, sulle Sierras Chicas e sul Cerro de la Virgen.",
        "23 米高的观景层可俯瞰镇中心屋顶，远眺谢拉斯奇卡斯山脉和圣母山。"
      ],
      [
        "El acceso es por la Oficina de Turismo en Julio A. Roca 168. Consultá allí el ingreso a la torre. Para llegar al mirador hay 98 escalones en caracol.",
        "Enter through the Tourism Office at Julio A. Roca 168. Ask there about admission to the tower. The lookout is up a 98-step spiral staircase.",
        "Si accede dall’ufficio turistico in Julio A. Roca 168. Chiedi lì come entrare nella torre. Il belvedere si raggiunge con 98 gradini a chiocciola.",
        "从 Julio A. Roca 168 号旅游办公室进入，先向工作人员询问登楼安排。到观景层要走 98 级螺旋楼梯。"
      ]
    ],
    [
      "Villa General Belgrano",
      "https://villageneralbelgrano.gob.ar/circuitos-a-pie-por-el-casco-historico/",
      "https://villageneralbelgrano.gob.ar/"
    ],
    [
      "Cadena 3",
      "https://www.cadena3.com/noticia/turismo/montaron-la-cupula-en-la-torre-de-villa-general-belgrano_247428"
    ]
  ],
  [
    "puente-colgante-santa-rosa",
    "Puente Colgante",
    "https://visitacalamuchita.com/photos/santa-rosa-puente-colgante.jpg",
    [
      "Cruce peatonal sobre el río Santa Rosa",
      "Footbridge over the Santa Rosa River",
      "Passerella sul fiume Santa Rosa",
      "横跨圣罗莎河的步行吊桥"
    ],
    [
      [
        "El puente marca uno de los cruces de la costanera cerca del centro. Desde la ribera se aprecia cómo el tablero y los cables se dibujan sobre el agua.",
        "The bridge marks a crossing on the riverfront near downtown. From the bank you can see the deck and cables outlined against the water.",
        "Il ponte segna un attraversamento del lungofiume vicino al centro. Dalla riva si distinguono l’impalcato e i cavi sopra l’acqua.",
        "吊桥是镇中心附近滨河步道的一处过河点。从岸上能看到桥面和缆索在水面上方的轮廓。"
      ],
      [
        "Acercate por la costanera desde el centro. Fotografialo de perfil desde el paseo y, si el paso está abierto, cruzá para ver la otra orilla. Dejá espacio a quienes van de paso.",
        "Approach along the riverfront from downtown. Photograph the bridge from the promenade and, if open, cross to see the opposite bank. Leave room for other pedestrians.",
        "Arriva dal centro lungo il lungofiume. Fotografa il ponte di profilo dal percorso e, se aperto, attraversalo per vedere l’altra riva. Lascia spazio agli altri pedoni.",
        "从镇中心沿滨河步道前往，先在岸上拍桥的侧面。通行时可过桥看看对岸，途中给其他行人留出空间。"
      ]
    ],
    [
      "Santa Rosa de Calamuchita",
      "https://visitacalamuchita.com/es/localidades/santa-rosa-de-calamuchita",
      "https://turismo.santarosamuni.com/"
    ]
  ],
  [
    "balneario-santa-rita",
    "Balneario Santa Rita",
    "https://visitacalamuchita.com/photos/santa-rosa-balneario-santa-rita.jpg",
    [
      "Un descanso junto al Puente de Hierro",
      "A riverside break by Puente de Hierro",
      "Una sosta sul fiume presso il Puente de Hierro",
      "铁桥旁的河岸休息点"
    ],
    [
      [
        "Santa Rita es un balneario del río Santa Rosa asociado al Puente de Hierro. La playa y la arboleda ofrecen dos perspectivas sobre el mismo tramo del río.",
        "Santa Rita is a riverside recreation area by Puente de Hierro. The beach and grove give you two ways to see this stretch of the river.",
        "Santa Rita è una zona balneare sul fiume Santa Rosa presso il Puente de Hierro. Spiaggia e alberi offrono due prospettive su questo tratto.",
        "Santa Rita 是圣罗莎河铁桥一带的亲水休闲区。可以分别从河滩和树林看同一段河面。"
      ],
      [
        "Buscá Balneario Santa Rita en el mapa y bajá a la orilla por un acceso habilitado. Elegí un lugar por encima de la línea del agua y respetá los avisos de crecida.",
        "Find Balneario Santa Rita on the map and follow a designated access to the bank. Choose a spot above the waterline and follow high-water notices.",
        "Cerca Balneario Santa Rita sulla mappa e scendi alla riva da un accesso consentito. Scegli un punto sopra il livello dell’acqua e rispetta gli avvisi di piena.",
        "在地图上找 Santa Rita 河岸浴场，从开放入口下到岸边。选择高于水线的地方休息，留意涨水公告。"
      ]
    ],
    [
      "Santa Rosa de Calamuchita",
      "https://visitacalamuchita.com/es/localidades/santa-rosa-de-calamuchita",
      "https://turismo.santarosamuni.com/"
    ]
  ],
  [
    "capilla-vieja-santa-rosa",
    "Capilla Vieja de Santa Rosa",
    "https://upload.wikimedia.org/wikipedia/commons/9/9e/Capilla_Vieja_Santa_Rosa_de_Calamuchita.jpg",
    [
      "La capilla de la antigua Estancia Santa Rosa",
      "The chapel of the old Estancia Santa Rosa",
      "La cappella dell’antica Estancia Santa Rosa",
      "圣罗莎旧庄园礼拜堂"
    ],
    [
      [
        "La capilla perteneció a la antigua Estancia Santa Rosa. Su presencia en el casco céntrico permite leer la historia del asentamiento antes de seguir hacia el río.",
        "The chapel belonged to the old Estancia Santa Rosa. Its place in the town centre gives a glimpse of the early settlement before you continue to the river.",
        "La cappella apparteneva all’antica Estancia Santa Rosa. La sua posizione in centro racconta la storia dell’insediamento prima di proseguire verso il fiume.",
        "礼拜堂曾属于圣罗莎旧庄园。前往河边之前，可以先在镇中心看看这座见证早期聚落历史的建筑。"
      ],
      [
        "Recorré el casco céntrico a pie y acercate a la capilla desde la calle. Tomá una foto general de la fachada y consultá en la oficina de informes si hay acceso al interior.",
        "Explore the old centre on foot and approach the chapel from the street. Take a wide photo of the façade and ask the visitor office about access to the interior.",
        "Esplora il centro storico a piedi e raggiungi la cappella dalla strada. Fotografa la facciata per intero e chiedi all’ufficio turistico se si può entrare.",
        "步行游览老城，从街道前往礼拜堂。可拍一张完整的立面照，想参观内部时先问游客咨询处。"
      ]
    ],
    [
      "Santa Rosa de Calamuchita",
      "https://cordobaturismo.gov.ar/experiencias/circuitos-historicos-y-culturales-en-santa-rosa-de-calamuchita/",
      "https://turismo.santarosamuni.com/"
    ],
    [
      "Analiasignorile · Wikimedia Commons · CC BY-SA 4.0",
      "https://commons.wikimedia.org/wiki/File:Capilla_Vieja_Santa_Rosa_de_Calamuchita.jpg"
    ]
  ],
  [
    "calicanto-jesuita",
    "Calicanto Jesuita",
    "https://cordobaturismo.gov.ar/wp-content/uploads/2021/08/WhatsApp-Image-2021-06-16-at-11.16.32-4.jpg",
    [
      "Un puente acueducto sobre el Arroyo Seco",
      "An aqueduct bridge over Arroyo Seco",
      "Un ponte acquedotto sull’Arroyo Seco",
      "横跨阿罗约塞科溪的古渡槽"
    ],
    [
      [
        "El puente acueducto formaba parte del sistema que llevaba agua a las huertas de la Estancia Jesuítica de San Ignacio. Podés observar cómo la estructura salva el desnivel del arroyo.",
        "The aqueduct bridge carried irrigation water to the gardens of the Jesuit Estancia de San Ignacio. Look at how the structure spans the drop across the creek.",
        "Il ponte acquedotto portava acqua per irrigare gli orti dell’Estancia gesuitica di San Ignacio. Osserva come la struttura supera il dislivello del torrente.",
        "这座桥式渡槽曾把灌溉用水送到圣伊格纳西奥耶稣会庄园的菜园。留意它如何跨过溪沟的高差。"
      ],
      [
        "El sitio queda a unos cuatro kilómetros del centro, en dirección a Amboy. Seguí el sendero hacia el Arroyo Seco y mirá el acueducto desde la orilla. Evitá subir a la mampostería.",
        "The site is about four kilometres from town towards Amboy. Follow the path to Arroyo Seco and view the aqueduct from the bank. Keep off the masonry.",
        "Il sito è a circa quattro chilometri dal centro, verso Amboy. Segui il sentiero fino all’Arroyo Seco e guarda l’acquedotto dalla riva. Evita di salire sulla muratura.",
        "遗址距镇中心约四公里，朝 Amboy 方向。沿小径到阿罗约塞科溪，从岸边看渡槽，不攀爬砌体。"
      ]
    ],
    [
      "Santa Rosa de Calamuchita",
      "https://cordobaturismo.gov.ar/experiencias/santa-rosa-de-calamuchita-calicanto/",
      "https://turismo.santarosamuni.com/"
    ]
  ]
];

export function attractionLocality(attraction: Attraction) {
  return attraction[5]?.[0] ?? 'La Cumbrecita';
}
