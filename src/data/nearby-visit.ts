type LocalizedText = readonly [string, string, string, string];

export type VisitDetail = {
  question: "interior" | "terrain" | "family" | "combine" | "water";
  photo: LocalizedText;
  answer: LocalizedText;
  observation?: LocalizedText;
};

export const visitDetails: Readonly<Record<string, VisitDetail>> = {
  "capilla": {
    "question": "interior",
    "photo": [
      "Encuadrá la fachada desde el claro, con los pinos a ambos lados.",
      "Frame the façade from the clearing with pines on both sides.",
      "Inquadra la facciata dalla radura con i pini ai lati.",
      "从林间空地拍摄正面，用两侧松树作边框。"
    ],
    "answer": [
      "Si hay una ceremonia, hacé la visita por fuera y mantené libre la entrada.",
      "If a service is taking place, stay outside and keep the doorway clear.",
      "Durante una funzione resta all’esterno e lascia libero l’ingresso.",
      "遇到仪式时在外部参观，并留出入口。"
    ]
  },
  "cascada": {
    "question": "terrain",
    "photo": [
      "Desde una parte ancha de la senda, incluí en la foto la pared rocosa y la caída completa.",
      "From a wide part of the path, frame the rock wall and the full drop.",
      "Da un tratto largo del sentiero inquadra la parete e l’intero salto.",
      "在较宽的步道路段同时拍下岩壁与完整瀑布。"
    ],
    "answer": [
      "La aproximación tiene subida y roca húmeda. Con lluvia, priorizá el camino de regreso.",
      "The approach climbs past wet rock. If it starts raining, prioritise getting back.",
      "L’accesso è in salita, con rocce umide. Se piove, dai priorità al rientro.",
      "进场有上坡，岩石容易湿滑。遇雨优先安排返程。"
    ]
  },
  "bosque-abedules": {
    "question": "family",
    "photo": [
      "Buscá un ángulo oblicuo que superponga troncos claros sin salir de la senda.",
      "Shoot across the path to layer pale trunks without stepping off it.",
      "Scatta in diagonale per sovrapporre i tronchi chiari, restando sul sentiero.",
      "沿小径斜向取景，让浅色树干在画面中交错。"
    ],
    "answer": [
      "Hacé una parada breve para comparar corteza y hojas. Llevá a los niños por la senda entre los árboles.",
      "Make a short stop to compare bark and leaves. Keep children on the path between the trees.",
      "Fai una breve sosta per confrontare cortecce e foglie. Tieni i bambini sul sentiero.",
      "可短停观察不同的树皮和叶片，带孩子时沿林中小径走。"
    ]
  },
  "fuente": {
    "question": "combine",
    "photo": [
      "Incluí la campana y las uniones de la madera en el mismo encuadre.",
      "Frame the bell and the timber joints together.",
      "Inquadra insieme la campana e gli incastri del legno.",
      "把钟和下方木构接合处放在同一画面。"
    ],
    "answer": [
      "Pasá primero por la fuente y después seguí hacia la capilla por el tramo alto del circuito histórico.",
      "Visit the fountain first, then take the upper historic circuit towards the chapel.",
      "Visita prima la fontana, poi segui il tratto alto del circuito storico verso la cappella.",
      "先看泉台，再走历史环线的上段前往礼拜堂。"
    ],
    "observation": [
      "La campana corona la estructura de madera; mirala junto al recorrido de piedra que comunica este rincón con la capilla.",
      "The bell crowns the wooden structure. Look at it in context with the stone path towards the chapel.",
      "La campana corona la struttura lignea. Osservala insieme al passaggio in pietra verso la cappella.",
      "钟安在木构顶部。观察时也可留意旁边通往礼拜堂的石砌步行路线。"
    ]
  },
  "plaza-pioneros": {
    "question": "combine",
    "photo": [
      "Fotografiá la plaza desde un extremo para mostrar la relación entre el espacio abierto y los árboles.",
      "Photograph from one end to show how the square sits among the trees.",
      "Fotografa da un’estremità per mostrare la piazza tra gli alberi.",
      "从广场一端取景，拍出开阔场地与周边树木的关系。"
    ],
    "answer": [
      "Sumala al paseo por las calles del pueblo. Dejá la caminata de montaña para una etapa aparte.",
      "Include the square on a village walk. Allow a separate stretch of the day for a mountain hike.",
      "Inseriscila nella passeggiata in paese e riserva un’altra parte della giornata alla montagna.",
      "将广场安排在村内散步时段，登山另留时间。"
    ]
  },
  "puente-ingreso": {
    "question": "terrain",
    "photo": [
      "Buscá un punto amplio de la ribera para encuadrar el puente y el Río del Medio de perfil.",
      "Find a wide spot on the bank for a side view of the bridge and Río del Medio.",
      "Cerca un punto ampio sulla riva per inquadrare di profilo il ponte e il Río del Medio.",
      "在宽敞的岸边拍桥的侧面，让中河进入画面。"
    ],
    "answer": [
      "El puente conecta el acceso con el casco peatonal. Hacé la parada de fotos antes o después de cruzar.",
      "The bridge links the entrance with the pedestrian village. Stop for photos before or after crossing.",
      "Il ponte collega l’ingresso al centro pedonale. Fermati a fotografare prima o dopo averlo attraversato.",
      "木桥连接入口与步行村，拍照停留安排在过桥前后。"
    ]
  },
  "cerro-wank": {
    "question": "terrain",
    "photo": [
      "Desde suelo firme en la cima, encuadrá el pueblo debajo y la línea de las Sierras Grandes al fondo.",
      "From firm ground on the summit, frame the village below against the Sierras Grandes.",
      "Dalla vetta, su terreno stabile, inquadra il paese in basso e le Sierras Grandes sullo sfondo.",
      "从山顶稳固地面向下拍村庄，远山作为背景。"
    ],
    "answer": [
      "La subida desde la pasarela del Almbach es empinada. Si el bosque ya te exige demasiado, regresá antes de la parte abierta.",
      "The climb from the Almbach footbridge is steep. If the woodland ascent is already too demanding, turn back before the open section.",
      "La salita dalla passerella sull’Almbach è ripida. Se il tratto nel bosco è già impegnativo, torna indietro prima della parte aperta.",
      "从阿尔姆巴赫溪木栈桥开始坡度较陡。若林中上坡已吃力，可在进入开阔地前折返。"
    ],
    "observation": [
      "Durante el ascenso, compará el tramo cerrado bajo los árboles con la vista que se abre al dejar el bosque.",
      "On the way up, compare the enclosed woodland with the view that opens as you leave the trees.",
      "Salendo confronta il tratto chiuso del bosco con il panorama che si apre oltre gli alberi.",
      "上坡时可对比林下封闭的视野与走出树林后的开阔山景。"
    ]
  },
  "camino-bosque": {
    "question": "combine",
    "photo": [
      "Fotografiá los cedros y cipreses desde un ensanche y usá los helechos como primer plano.",
      "Photograph the cedars and cypresses from a wider spot, with ferns in the foreground.",
      "Da un punto più largo fotografa cedri e cipressi con le felci in primo piano.",
      "从较宽的路段拍雪松和柏树，用蕨类作前景。"
    ],
    "answer": [
      "El tramo forestal desemboca junto a La Capilla. Podés hacer ambas paradas durante el mismo paseo.",
      "The woodland section ends by La Capilla. You can see both on the same walk.",
      "Il tratto nel bosco termina accanto alla cappella. Puoi visitarli durante la stessa passeggiata.",
      "林间步道在礼拜堂旁结束，可以在同一次散步中游览两处。"
    ]
  },
  "calle-oscura": {
    "question": "interior",
    "photo": [
      "Desde el camino, usá las raíces y el muro de piedra como líneas hacia el túnel de pinos.",
      "From the lane, use the roots and stone wall to lead into the pine canopy.",
      "Dalla strada usa radici e muro in pietra per guidare lo sguardo verso la galleria di pini.",
      "从路上以树根和石墙作引导线，将视线带向松树拱廊。"
    ],
    "answer": [
      "Carpe Diem se observa desde el camino público. Continuá por el circuito histórico sin bajar a la vivienda.",
      "View Carpe Diem from the public lane. Continue on the historic circuit without descending to the house.",
      "Osserva Carpe Diem dal passaggio pubblico e prosegui sul circuito senza scendere alla casa.",
      "从公共道路看 Carpe Diem，继续沿历史环线走即可，无需下到住宅。"
    ]
  },
  "capilla-inmaculada-los-reartes": {
    "question": "combine",
    "photo": [
      "Tomá la fachada en diagonal para mostrar el espesor de los muros y la línea de tejas.",
      "Shoot the façade obliquely to show the thickness of the walls and the roof tiles.",
      "Fotografa la facciata di sbieco per mostrare lo spessore dei muri e la linea delle tegole.",
      "从斜侧面拍立面，拍出墙体厚度与瓦屋顶线条。"
    ],
    "answer": [
      "Después de la capilla, seguí a pie por las casonas de adobe hasta la pulpería Don Segundo Sombra.",
      "After the chapel, walk past the adobe houses to the Don Segundo Sombra store.",
      "Dopo la cappella, passa tra le case in adobe fino alla bottega Don Segundo Sombra.",
      "看完礼拜堂，可穿过土坯老宅步行到 Don Segundo Sombra 老商铺。"
    ],
    "observation": [
      "Mirá la capilla junto con las casonas vecinas. Los muros de adobe y las cubiertas de teja relacionan los edificios a escala de calle.",
      "Look at the chapel alongside the neighbouring houses. The adobe walls and tiled roofs tie the buildings together at street level.",
      "Osserva la cappella insieme alle case vicine. I muri in adobe e i tetti di tegole legano gli edifici lungo la strada.",
      "把礼拜堂和沿街老宅放在一起看。土坯墙和瓦屋顶是认识这片历史街区的线索。"
    ]
  },
  "pozo-verde": {
    "question": "terrain",
    "photo": [
      "Desde la senda de ribera, encuadrá el agua entre la vegetación sin pisar el borde húmedo.",
      "Frame the water through vegetation from the creekside path, keeping clear of wet edges.",
      "Inquadra l’acqua tra la vegetazione dal sentiero, evitando il bordo bagnato.",
      "从溪畔步道隔着植被拍水潭，避开湿滑岸边。"
    ],
    "answer": [
      "Para una visita corta, volvé desde la poza. La continuación hacia Cerro Mirador agrega la subida y el regreso por la ladera.",
      "For a short visit, turn back at the pool. Continuing to Cerro Mirador adds a climb and a return along the hillside.",
      "Per una visita breve torna indietro dalla pozza. Il Cerro Mirador aggiunge una salita e il rientro lungo il pendio.",
      "短程游览可从水潭折返。继续走到 Cerro Mirador 还需爬坡，并沿山坡返回。"
    ]
  },
  "reserva-la-cascada-santa-rosa": {
    "question": "water",
    "photo": [
      "Usá terreno firme para encuadrar el salto del Loyola con la vegetación de la quebrada.",
      "From firm ground, frame the Loyola waterfall with the ravine vegetation.",
      "Da terreno stabile inquadra il salto del Loyola con la vegetazione della gola.",
      "在稳固地面拍洛约拉溪瀑布，把峡谷植被纳入画面。"
    ],
    "answer": [
      "Ambos ramales llegan al salto y atraviesan el arroyo. Consultá el estado de los cruces en el registro antes de entrar.",
      "Both branches reach the waterfall and cross the creek. Ask about crossing conditions at registration.",
      "Entrambi i rami arrivano alla cascata e attraversano il torrente. Chiedi dei guadi al punto di registrazione.",
      "高线和低线都到瀑布，也都需要过溪。进场登记时先询问涉水路段的情况。"
    ],
    "observation": [
      "El bosque serrano y el arroyo forman parte de la visita desde el primer tramo. Las postas numeradas permiten seguir el avance hasta la bifurcación.",
      "Native woodland and the creek are part of the walk from the start. The numbered trail markers let you track progress to the fork.",
      "Bosco autoctono e torrente accompagnano già il primo tratto. Le tappe numerate indicano il progresso fino al bivio.",
      "从起步段就能观察原生山林和溪流。沿编号路标行走，可以判断离岔路口还有多远。"
    ]
  },
  "bosque-bajo": {
    "question": "terrain",
    "photo": [
      "Encuadrá la ladera de helechos desde el lado opuesto de la vertiente.",
      "Frame the fern-covered slope from the opposite side of the spring.",
      "Inquadra il pendio di felci dal lato opposto della sorgente.",
      "从泉水对面拍布满蕨类的山坡。"
    ],
    "answer": [
      "Para cerrar el paseo, seguí el callejón que sale junto al Hotel Cumbrecita.",
      "Finish via the lane that comes out beside Hotel Cumbrecita.",
      "Termina la passeggiata dal vicolo che sbuca accanto all’Hotel Cumbrecita.",
      "逛完沿小巷走，可在 Hotel Cumbrecita 旁回到主街。"
    ]
  },
  "pampita": {
    "question": "family",
    "photo": [
      "Usá una roca cercana como primer plano y dejá que el pastizal conduzca hacia la sierra.",
      "Use a nearby boulder in the foreground and let the grassland lead towards the hills.",
      "Usa un masso in primo piano e lascia che la prateria guidi lo sguardo verso i monti.",
      "用近处巨石作前景，让草地延伸到远山。"
    ],
    "answer": [
      "En la llanura abierta, llevá agua y protección solar. Rodeá al ganado con distancia.",
      "Bring water and sun protection on the open plain. Give grazing animals plenty of space.",
      "Porta acqua e protezione solare nella pianura aperta. Mantieni le distanze dal bestiame.",
      "开阔草地上带水并做好防晒，远远绕开牲畜。"
    ],
    "observation": [
      "El pastizal abierto permite apreciar el contraste con los pinares plantados junto al pueblo.",
      "The open grassland shows how different the planted pine woods around the village look.",
      "La prateria aperta mette in evidenza il contrasto con le pinete piantate intorno al paese.",
      "开阔草地与村周人工种植的松林形成鲜明对比。"
    ]
  },
  "rio-medio": {
    "question": "water",
    "photo": [
      "Desde la orilla, buscá los remansos del tramo rocoso y encuadrá el agua entre las piedras.",
      "Look for calm pools in the rocky stretch and frame the water between stones from the bank.",
      "Cerca le pozze tranquille nel tratto roccioso e inquadra l’acqua tra le pietre dalla riva.",
      "从河岸找岩石间的缓水潭，让水面与两侧岩石同框。"
    ],
    "answer": [
      "Si el cauce crece, quedate en el paseo alto y usá el puente para cambiar de orilla.",
      "In high water, stay on the upper path and use the bridge to change banks.",
      "Se il fiume è in piena, resta sul percorso alto e usa il ponte per cambiare riva.",
      "涨水时走较高的沿岸步道，需要换岸就走桥。"
    ]
  },
  "castillo": {
    "question": "interior",
    "photo": [
      "Enmarcá el volumen de piedra entre los árboles desde el camino público.",
      "Frame the stone building between the trees from the public path.",
      "Inquadra l’edificio di pietra tra gli alberi dal percorso pubblico.",
      "从公共道路把树木之间的石屋纳入画面。"
    ],
    "answer": [
      "La parada se centra en el exterior de la casa. Buscá detalles visibles de piedra y madera desde el recorrido público.",
      "Plan on an exterior stop. Look for visible stone and timber details from the public route.",
      "La sosta si concentra sull’esterno della casa. Cerca dettagli di pietra e legno dal percorso pubblico.",
      "这处停留适合看住宅外观，从公共道路观察看得见的石材与木作细节。"
    ],
    "observation": [
      "Müller usaba banderas para comunicar a los vecinos cómo se encontraba. La historia local recupera esa relación entre la casa y la comunidad.",
      "Müller used flags to tell his neighbours how he was doing. The story links the house to the daily life of the village.",
      "Müller usava bandiere per comunicare ai vicini come stava. L’episodio lega la casa alla vita quotidiana del paese.",
      "米勒曾用不同颜色的旗帜向邻居传达自己的状况。这个细节也让人了解到这座住宅与早期村民生活的联系。"
    ]
  },
  "mirador-del-filo": {
    "question": "terrain",
    "photo": [
      "Usá la ladera cercana como primer plano para mostrar la profundidad de la reserva.",
      "Frame the near hillside in the foreground to show the depth of the reserve.",
      "Metti il pendio vicino in primo piano per mostrare la profondità della riserva.",
      "把近处山坡放在前景，拍出保护区的纵深。"
    ],
    "answer": [
      "Desde el estacionamiento superior la ida baja. Conservá tiempo y energía para el regreso cuesta arriba.",
      "The outbound leg from the upper car park goes downhill. Leave time and energy for the climb back.",
      "Dal parcheggio superiore si scende all’andata. Conserva tempo ed energie per risalire.",
      "从上方停车场出发先下坡，要为回程爬坡留时间和体力。"
    ]
  },
  "cristo-chico": {
    "question": "combine",
    "photo": [
      "Desde el área de descanso, encuadrá el hito con los árboles y el cielo de fondo.",
      "From the rest area, frame the landmark against the trees and sky.",
      "Dall’area di sosta inquadra il punto di riferimento con alberi e cielo sullo sfondo.",
      "从休息区取景，把地标与后方树林、天空一起拍入画面。"
    ],
    "answer": [
      "Hacelo al comienzo del circuito histórico; después volvé a la calle principal para continuar hacia la capilla.",
      "Make it an early stop on the historic circuit, then return to the main street towards the chapel.",
      "Fermati all’inizio del circuito storico, poi torna sulla via principale verso la cappella.",
      "把它安排在历史环线起点附近，看完回主街再往礼拜堂走。"
    ],
    "observation": [
      "La posición del mirador, en un desvío cercano al puente, permite volver a la calle principal sin completar el circuito entero.",
      "The viewpoint is off a spur near the bridge, so you can return to the main street without completing the full circuit.",
      "Il belvedere si trova su una deviazione vicino al ponte, da cui si torna sulla via principale senza completare tutto il circuito.",
      "观景台在桥边支路上，短程到访后可直接回主街，无需走完整条环线。"
    ]
  },
  "lago-de-los-patos": {
    "question": "family",
    "photo": [
      "Buscá reflejos bajo las ramas desde un punto alto de la orilla.",
      "Look for reflections under the branches from a raised spot on the bank.",
      "Cerca i riflessi sotto i rami da un punto rialzato della riva.",
      "从较高的岸边拍枝叶下的水面倒影。"
    ],
    "answer": [
      "Es una parada para observar el agua y las aves desde la ribera. Dejá que las aves se acerquen por sí solas.",
      "This is a stop to watch the water and birds from the bank. Let birds approach on their own.",
      "È una sosta per osservare acqua e uccelli dalla riva. Lascia che gli uccelli si avvicinino da soli.",
      "适合从岸边观水、观鸟，让鸟类自行活动。"
    ]
  },
  "sendero-yucac": {
    "question": "water",
    "photo": [
      "Tomá la curva del río en diagonal desde la senda para incluir la poza y el bancal.",
      "Shoot across the river bend from the trail to frame the pool and the rock shelf.",
      "Inquadra in diagonale l’ansa dal sentiero per includere pozza e ripiano roccioso.",
      "从步道斜拍河湾，让水潭和岩石平台同框。"
    ],
    "answer": [
      "Con el río crecido el sendero cierra. Elegí un paseo por el casco histórico durante el cierre.",
      "The trail closes in high water. Walk the historic centre while it is closed.",
      "Il sentiero chiude in piena. Durante la chiusura scegli una passeggiata nel centro storico.",
      "河水上涨时步道关闭，关闭期间可改走老城历史环线。"
    ]
  },
  "sendero-ibachume": {
    "question": "terrain",
    "photo": [
      "En el punto panorámico final, buscá un encuadre que muestre los dos cauces antes de su unión.",
      "At the final viewpoint, frame the two channels before they meet.",
      "All’ultimo punto panoramico inquadra i due corsi prima della confluenza.",
      "在终点观景处取景，拍出汇合前的两条河道。"
    ],
    "answer": [
      "Calculá seis kilómetros de ida y vuelta. Podés hacer una caminata más corta y dar la vuelta en uno de los miradores intermedios.",
      "Allow for six kilometres round trip. For a shorter walk, turn back at one of the viewpoints along the way.",
      "Calcola sei chilometri tra andata e ritorno. Per una passeggiata più breve, torna indietro da un punto panoramico intermedio.",
      "完整路线往返约六公里。想走短程，可以选途中一个观景点折返。"
    ]
  },
  "paseo-esculturas-los-reartes": {
    "question": "combine",
    "photo": [
      "Fotografiá cada pieza desde dos lados para distinguir la silueta y los materiales reutilizados.",
      "Photograph a piece from two sides to show its silhouette and reclaimed materials.",
      "Fotografa un’opera da due lati per mostrare sagoma e materiali recuperati.",
      "从两侧拍同一件雕塑，以便看清轮廓和使用的回收材料。"
    ],
    "answer": [
      "El recorrido tiene dos sectores. Empezá junto a Turismo y seguí a La Hondonada si querés ver el segundo conjunto.",
      "There are two sections. Start by the Tourism Office, then head to La Hondonada for the second collection.",
      "Il percorso ha due settori. Inizia presso l’ufficio turistico, poi vai a La Hondonada per il secondo gruppo.",
      "展区分两处。从旅游办公室旁开始，想看第二组作品再去 La Hondonada。"
    ]
  },
  "huella-comechingon": {
    "question": "water",
    "photo": [
      "Desde roca firme, aprovechá la luz lateral para revelar la profundidad del mortero en la foto.",
      "From firm ground, use side light to reveal the depth of the mortar.",
      "Da terreno stabile usa la luce laterale per mostrare la profondità del mortaio.",
      "站在稳固地面，用侧光拍出石臼凹槽的深度。"
    ],
    "answer": [
      "Si el agua cubre las rocas, dejá la parada para otro momento y consultá el plano de los sectores de ribera.",
      "If water covers the rocks, postpone the stop and consult the map of riverbank sectors.",
      "Se l’acqua copre le rocce, rimanda la sosta e consulta la mappa dei settori lungo la riva.",
      "水位盖过岩石时改日再来，并用沿岸分区地图了解各处位置。"
    ],
    "observation": [
      "Observá los cambios de tamaño y forma entre los morteros. La concavidad es parte de la roca, por eso conviene verla con luz rasante.",
      "Compare the size and shape of the mortars. The hollows are part of the bedrock and are easiest to see in low-angle light.",
      "Confronta dimensioni e forme dei mortai. Le cavità fanno parte della roccia e si vedono meglio con luce radente.",
      "比较不同石臼的大小和形状。凹槽直接凿在岩石上，侧光下更容易看清。"
    ]
  },
  "pulperia-don-segundo-sombra": {
    "question": "interior",
    "photo": [
      "Desde la vereda, encuadrá el local junto con las casas bajas de la calle.",
      "From the pavement, frame the shop alongside the low houses on its street.",
      "Dal marciapiede inquadra la bottega insieme alle case basse della via.",
      "从人行道把老铺与沿街低矮的住宅放在同一画面。"
    ],
    "answer": [
      "Si el comercio está atendiendo, preguntá al personal antes de fotografiar el interior.",
      "If the shop is open, ask staff before taking indoor photos.",
      "Se la bottega è aperta, chiedi al personale prima di fotografare l’interno.",
      "商铺营业时，拍摄室内之前先征得店家同意。"
    ],
    "observation": [
      "La combinación de tienda y bar ayuda a entender para qué servía una pulpería en el pueblo: comprar provisiones y encontrarse con los vecinos.",
      "The combination of a store and bar shows what a pulpería did in village life: it was where people bought supplies and met their neighbours.",
      "L’abbinamento tra bottega e bar spiega il ruolo della pulpería: rifornirsi e incontrare i vicini.",
      "杂货铺和酒吧合在同一处，体现了传统乡村商铺的两项功能：买日用物资，也在这里和邻居碰面。"
    ]
  },
  "cerro-de-la-virgen": {
    "question": "terrain",
    "photo": [
      "Desde el primer cerro, encuadrá el valle con una referencia del sendero en primer plano.",
      "From the first hill, frame the valley with a section of trail in the foreground.",
      "Dal primo colle inquadra la valle con un tratto di sentiero in primo piano.",
      "从第一座山头拍摄山谷，让一段步道进入前景。"
    ],
    "answer": [
      "Podés terminar el ascenso en el Cerro de la Virgen. Continuá al Pico Alemán solo si tenés tiempo de bajar con luz.",
      "You can end the climb at Cerro de la Virgen. Continue to Pico Alemán only if you have enough daylight to descend.",
      "Puoi concludere la salita al Cerro de la Virgen. Prosegui al Pico Alemán solo se puoi scendere con la luce.",
      "可以把圣母山作为终点。只有留够白天下山的时间，再继续前往 Pico Alemán。"
    ]
  },
  "paseo-de-los-arroyos": {
    "question": "family",
    "photo": [
      "Desde un punto ancho, encuadrá la senda sombreada y el arroyo en líneas paralelas.",
      "From a wider spot, frame the shaded path and creek as parallel lines.",
      "Da un punto più largo inquadra il sentiero ombreggiato e il torrente come linee parallele.",
      "从较宽的路段取景，用林荫小径和溪流形成两条平行线。"
    ],
    "answer": [
      "Para una salida corta, caminá junto al arroyo y volvé hacia la avenida principal cuando quieras comer o descansar.",
      "For a short outing, follow the creek and return to the main avenue for a meal or a break.",
      "Per un’uscita breve segui il torrente e torna verso la via principale per mangiare o riposare.",
      "短程散步可沿溪走，想吃饭或休息时再返回主街。"
    ]
  },
  "torre-del-reloj-vgb": {
    "question": "interior",
    "photo": [
      "Desde arriba, compará las perspectivas hacia los tejados y hacia el Cerro de la Virgen.",
      "From the top, compare the view over the roofs with the view towards Cerro de la Virgen.",
      "Dall’alto confronta la vista sui tetti con quella verso il Cerro de la Virgen.",
      "从楼上分别向镇中心屋顶和圣母山方向取景。"
    ],
    "answer": [
      "El mirador se alcanza por 98 escalones de caracol. Consultá con Turismo las condiciones de acceso antes de comprar una entrada o hacer fila.",
      "The lookout is reached by 98 spiral steps. Ask the Tourism Office about access before paying or queueing.",
      "Il belvedere si raggiunge con 98 gradini a chiocciola. Chiedi all’ufficio turistico come accedere prima di pagare o fare la fila.",
      "观景层需走 98 级螺旋楼梯。排队或购票前可问旅游办公室了解进入条件。"
    ],
    "observation": [
      "La cúpula se montó en 2019. Antes de subir, mirá desde la calle la transición entre el cuerpo de la torre y su remate.",
      "The dome was installed in 2019. Before climbing, look from street level at how it caps the tower.",
      "La cupola fu montata nel 2019. Prima di salire, guarda dalla strada come conclude il corpo della torre.",
      "钟楼的穹顶于 2019 年安装。登楼之前，可以先从街上看塔身与穹顶如何衔接。"
    ]
  },
  "puente-colgante-santa-rosa": {
    "question": "combine",
    "photo": [
      "Desde el paseo de ribera, dejá espacio alrededor del puente para mostrar el río y los cables.",
      "From the riverside path, leave room around the bridge in the frame for the water and cables.",
      "Dal lungofiume lascia spazio nell’inquadratura attorno al ponte per includere acqua e cavi.",
      "从滨河步道拍摄，在桥周围留出画面空间，把水面和缆索拍进去。"
    ],
    "answer": [
      "Podés sumar el puente a un paseo a pie desde el centro y volver por la costanera sin entrar al agua.",
      "Include the bridge on a walk from downtown and return along the waterfront without entering the water.",
      "Inserisci il ponte in una passeggiata dal centro e torna lungo il fiume senza entrare in acqua.",
      "可以从镇中心步行到桥，再沿滨河步道返回，全程无需下水。"
    ]
  },
  "balneario-santa-rita": {
    "question": "water",
    "photo": [
      "Desde terreno seco, encuadrá la playa y el Puente de Hierro en planos separados.",
      "From dry ground, take separate frames of the beach and Puente de Hierro.",
      "Da terreno asciutto fotografa separatamente la spiaggia e il Puente de Hierro.",
      "在干燥地面分别拍河滩与铁桥。"
    ],
    "answer": [
      "Para descansar, elegí un punto alto junto a la arboleda. Si hay avisos de crecida, mantenete en el paseo superior.",
      "For a break, choose higher ground by the trees. If a high-water notice is posted, stay on the upper path.",
      "Per una sosta scegli un punto rialzato vicino agli alberi. In caso di avvisi di piena resta sul percorso alto.",
      "休息时可选树林旁的高处。遇涨水公告时留在上方步道。"
    ]
  },
  "capilla-vieja-santa-rosa": {
    "question": "interior",
    "photo": [
      "Desde la calle, tomá una foto del volumen de la capilla con la torre en el mismo cuadro.",
      "From the street, frame the chapel and its tower together.",
      "Dalla strada inquadra insieme il corpo della cappella e la torre.",
      "从街上把礼拜堂主体和塔楼一同拍入画面。"
    ],
    "answer": [
      "La visita exterior encaja en cualquier paseo por el casco histórico. Preguntá en Turismo por la apertura del interior.",
      "An exterior stop fits into a walk through the historic centre. Ask the Tourism Office about interior access.",
      "La visita esterna si abbina alla passeggiata nel centro storico. Chiedi all’ufficio turistico dell’apertura interna.",
      "外观可纳入老城步行游览。想进堂内，可向旅游办公室询问开放安排。"
    ],
    "observation": [
      "Córdoba Turismo sitúa la historia de la capilla más de dos siglos atrás. La fachada y la torre ayudan a reconocerla durante el paseo céntrico.",
      "Córdoba Tourism traces the chapel’s history back more than two centuries. Its façade and tower make it easy to spot on the town-centre walk.",
      "Córdoba Turismo fa risalire la storia della cappella a oltre due secoli fa. Facciata e torre aiutano a riconoscerla durante la passeggiata in centro.",
      "据科尔多瓦旅游局资料，这座礼拜堂已有两百多年历史。走镇中心路线时，可凭正面和塔楼辨认。"
    ]
  },
  "calicanto-jesuita": {
    "question": "terrain",
    "photo": [
      "Desde la orilla, encuadrá el paso sobre el arroyo para mostrar el arco y su relación con el lecho.",
      "From the bank, frame the crossing to show the arch and its relationship to the creek bed.",
      "Dalla riva inquadra l’attraversamento per mostrare l’arco e il letto del torrente.",
      "从岸边拍渡槽跨溪的一段，展示拱券与溪床的关系。"
    ],
    "answer": [
      "El sendero final es angosto. Para ver la obra hidráulica, quedate en la orilla y evitá pisar los muros.",
      "The final path is narrow. View the aqueduct from the bank and keep off its walls.",
      "Il sentiero finale è stretto. Guarda l’acquedotto dalla riva, senza salire sui muri.",
      "最后一段小径较窄。从岸边观察渡槽，避免踩踏墙体。"
    ],
    "observation": [
      "La obra original usó piedra, cal y ladrillo artesanal. Las reparaciones incorporaron otros ladrillos y cemento. Desde la orilla distinguí el arco y el canal superior.",
      "The original aqueduct used stone, lime and handmade brick. Later repairs added other bricks and cement. From the bank, look for the arch and the channel above it.",
      "L’opera originale usava pietra, calce e mattoni artigianali. Le riparazioni aggiunsero altri mattoni e cemento. Dalla riva osserva l’arco e il canale superiore.",
      "最初的渡槽使用石材、石灰与手工砖，后来修缮加入了其他砖材和水泥。从溪岸可辨认下方的拱券与上方的输水渠。"
    ]
  }
};
