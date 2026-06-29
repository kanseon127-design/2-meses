/* ═══════════════════════════════════════════════════════════════════
   ACUARIO · 8 ACTOS · CINEMATOGRÁFICO
   LightingManager · Parallax · Glassmorphism · Pullback Reveal
   Vanilla JS · Canvas 2D · 60 FPS · requestAnimationFrame
═══════════════════════════════════════════════════════════════════ */
'use strict';

/* ─────────────────────────────────────────────────────────────
   §1  CONSTANTES DE TIEMPO
───────────────────────────────────────────────────────────────── */
const TOTAL_DURATION_S = 300;

const ACT_DURATIONS = [
  60,  // Acto 1 — El Silencio        (5 fragmentos)
  60,  // Acto 2 — La Inmersión       (5 fragmentos)
  32,  // Acto 3 — El Despertar       (5 fragmentos)
  40,  // Acto 4 — El Reflejo         (6 fragmentos, incluyendo el puente final)
  26,  // Acto 5 — La Constelación
  26,  // Acto 6 — La Corriente
  36,  // Acto 7 — El Cielo Abriéndose
  20,  // Acto 8 — El Hogar
]; // Total = 300 s

const ACT_TRIGGERS = (() => {
  const total = ACT_DURATIONS.reduce((a,b)=>a+b,0);
  let acc = 0;
  return ACT_DURATIONS.map(d=>{ const t=acc/total; acc+=d; return t; });
})();

const AUTOPILOT_SPEED = 1 / (TOTAL_DURATION_S * 1000);
const RESUME_GRACE_S  = 10;
const FRAGMENT_DISPLAY_MS = 9500;  // tiempo visible de cada fragmento (ms)

/* ─────────────────────────────────────────────────────────────
   §2  POEMA — Acto 1 (5 fragmentos) + Actos 3–7 (28 fragmentos)
───────────────────────────────────────────────────────────────── */
const POEM_FRAGMENTS = [

  /* ── Acto 1: El Silencio ── distribuidos por todo el acto */
  {id:'a1p1', act:1, position:'center', actLabel:'El Silencio',
   lines:'Dicen que el universo nunca deja espacios vacíos,\nque incluso el silencio guarda una melodía\nesperando el instante correcto para ser escuchada.\n\nAun así, hubo noches en las que miré el cielo\npreguntándome si alguna estrella conocería mi nombre,\nsi en algún rincón del infinito existía un latido\ndestinado a caminar junto al mío.',
   sub:'I', mediaEvent:null},

  {id:'a1p2', act:1, position:'left', actLabel:'El Silencio',
   lines:'Con el paso del tiempo aprendí a creer\nque quizá el amor era una cima reservada\npara quienes jamás se equivocaban.\n\nPensé que debía pulir cada una de mis imperfecciones\nhasta convertirme en alguien digno de ser elegido,\nsin saber que las flores nunca florecen porque sean perfectas,\nsino porque el sol decidió abrazarlas\nuna mañana de primavera.',
   sub:'II', mediaEvent:null},

  {id:'a1p3', act:1, position:'right', actLabel:'El Silencio',
   lines:'Vivía contemplando el horizonte\ncomo quien espera un amanecer que tarda demasiado en llegar.\n\nNo era tristeza, era una espera silenciosa,\nde esas que no hacen ruido pero habitan el corazón,\ncomo el mar que besa la orilla una y otra vez\nsin cansarse jamás de creer\nque el siguiente abrazo será distinto.',
   sub:'III', mediaEvent:null},

  {id:'a1p4', act:1, position:'center', actLabel:'El Silencio',
   lines:'Ahora entiendo que el destino\nrara vez anuncia sus milagros.\n\nNo hace sonar campanas\nni pinta constelaciones nuevas sobre el cielo.\nPrefiere esconderlos en las casualidades más pequeñas,\nen conversaciones que parecen comunes,\nen encuentros que pasan desapercibidos para el mundo,\npero que el alma reconoce desde el primer instante.',
   sub:'IV', mediaEvent:null},

  {id:'a1p5', act:1, position:'bottom', actLabel:'El Silencio',
   lines:'Quizá por eso las historias más hermosas\nnunca comienzan cuando dos personas se encuentran.\n\nComienzan mucho antes,\ncuando dos corazones, sin conocerse todavía,\nya estaban aprendiendo a caminar hacia el mismo cielo,\nguiados por una luz tan discreta\nque solo podía ser vista por aquello\nque nunca deja de creer: el amor.',
   sub:'V', mediaEvent:null},

  /* ── Acto 2: La Inmersión ── con efecto partículas al desvanecerse */
  {id:'a2p1', act:2, position:'center', actLabel:'La Inmersión',
   lines:'Quizá el universo jamás escribe los encuentros con tinta,\nprefiere bordarlos despacio entre el tiempo y el espacio,\npara que un día dos caminos, sin saberlo siquiera,\ndescubran que siempre caminaron hacia el mismo firmamento.\nPorque hay milagros que no llegan haciendo ruido,\nllegan en silencio... y terminan cambiándolo todo.',
   sub:'VI', mediaEvent:null},

  {id:'a2p2', act:2, position:'right', actLabel:'La Inmersión',
   lines:'No descendiste envuelto entre constelaciones,\nni el cielo anunció tu llegada con un coro de luceros,\napareciste con la calma de la lluvia cuando besa la tierra,\ncon la dulzura del alba despertando los senderos.\nY sin pedir permiso, comenzaste a habitar\nel jardín donde mis primaveras llevaban años queriendo despertar.',
   sub:'VII', mediaEvent:null},

  {id:'a2p3', act:2, position:'left', actLabel:'La Inmersión',
   lines:'Desde entonces el tiempo aprendió otro lenguaje,\nlas horas dejaron de correr para empezar a florecer,\nlos segundos ya no eran simples instantes pasajeros,\neran pequeños universos donde podía volver a nacer,\nporque algunas personas no llegan para ocupar un lugar,\nllegan para convertirse en el lugar al que siempre quieres volver\ny ese eres tú.',
   sub:'VIII', mediaEvent:null},

  {id:'a2p4', act:2, position:'center', actLabel:'La Inmersión',
   lines:'Fue extraño descubrir que la distancia ya no se medía en pasos,\nsino en el tiempo que faltaba para volver a encontrarte.\nLas noches dejaron de ser solamente noches,\nse volvieron puentes invisibles para acercarme a tu parte.\nY mientras el mundo seguía girando sin detenerse,\nmi corazón aprendía, poco a poco, una nueva forma de verse.',
   sub:'IX', mediaEvent:null},

  {id:'a2p5', act:2, position:'bottom', actLabel:'La Inmersión',
   lines:'Hoy comprendo que las casualidades más hermosas\njamás fueron simples accidentes del destino.\nEran estrellas inclinándose despacio sobre nuestro cielo,\neran olas dibujando un mismo camino.\nPorque mucho antes de aprender nuestros nombres,\nquizá nuestras almas ya se buscaban entre los horizontes.',
   sub:'X', mediaEvent:null},

  /* ── Acto 3: El día en que mi corazón comenzó a pronunciar tu nombre ── */
  {id:'p01',act:3,position:'center',actLabel:'El Despertar',
   lines:'Sin darme cuenta, comencé a esperarte\nen las cosas más pequeñas\ncomo en el sonido de una notificación,\nen el instante en que el cielo anunciaba la llegada de la noche,\nporque había descubierto que algunos minutos\nguardan más vida que un día entero\nsin la persona correcta.',
   sub:'XI', mediaEvent:null},

  {id:'p02',act:3,position:'left',actLabel:'El Despertar',
   lines:'Fue entonces cuando comprendí\nque el corazón jamás avisa cuándo empieza a enamorarse.\nNo golpea la puerta, no pide permiso,\nsimplemente florece en silencio,\ncomo florecen los cerezos después del invierno,\nhasta que un día descubres que todo tu paisaje cambió.',
   sub:'XII', mediaEvent:null},

  {id:'p03',act:3,position:'right',actLabel:'El Despertar',
   lines:'Quería escuchar tu voz...\ny qué extraño resulta escribirlo,\nporque nunca imaginé que unas cuantas palabras\npudieran convertirse en refugio.\nDesde entonces comprendí que también existen abrazos\ncapaces de llegar hechos sonido.',
   sub:'XIII', mediaEvent:null},

  {id:'p04',act:3,position:'center',actLabel:'El Despertar',
   lines:'Cada conversación contigo\ndejaba una pequeña luz encendida dentro de mí.\nY cuando la noche volvía a cubrir el cielo con su inmenso manto,\nmi corazón sonreía en silencio,\nporque sabía que, en algún lugar bajo esas mismas estrellas,\nvolvería a encontrarte una vez más.',
   sub:'XIV', mediaEvent:null},

  {id:'p05',act:3,position:'bottom',actLabel:'El Despertar',
   lines:'Quizá fue en ese instante cuando dejé de preguntarme\nsi el destino existía.\nPorque, si amar era descubrir un hogar en una voz,\nesperar la noche como quien espera el amanecer,\ny encontrar paz en la simple alegría de saber\nque tú también estabas ahí...\nentonces comprendí que mi corazón\nya había comenzado a elegirte mucho antes que yo.',
   sub:'XV', mediaEvent:null},
  /* ── Acto 4: Donde el reflejo aprendió a sonreír ── */
  {id:'p06',act:4,position:'center',actLabel:'El Reflejo',
   lines:'Durante mucho tiempo miré mi reflejo\ncreyendo que todavía le faltaban colores,\ncomo si en algún rincón del tiempo existiera\nuna versión mejor de mí esperando florecer.\nHasta que llegaste...\ny comprendí que nunca fui un cielo incompleto,\nsolo uno que aún no aprendía\na contemplar su propia luz.',
   sub:'XXI', mediaEvent:null},

  {id:'p07',act:4,position:'left',actLabel:'El Reflejo',
   lines:'Jamás intentaste cambiar aquello que soy,\nni pediste que escondiera mis imperfecciones.\nSimplemente llegaste con una mirada tan sincera,\nque terminó abrazando incluso aquello\nque yo todavía no sabía perdonar de mí.\nY qué hermoso milagro es sentirse suficiente\nsin haber tenido que dejar de ser uno mismo.',
   sub:'XXII', mediaEvent:null},

  {id:'p08',act:4,position:'right',actLabel:'El Reflejo',
   lines:'Fue extraño...\nporque el cristal seguía reflejando el mismo rostro,\npero mi corazón contemplaba un universo distinto.\nPor primera vez dejé de buscar lo que me faltaba,\npara descubrir la belleza inmensa\nde todo aquello que siempre había vivido dentro de mí.',
   sub:'XXIII', mediaEvent:null},

  {id:'p09',act:4,position:'center',actLabel:'El Reflejo',
   lines:'Quizá el amor más puro\nno consiste en encontrar a alguien perfecto,\nsino en encontrar unos ojos capaces de descubrir jardines\ndonde nosotros solo veíamos invierno.\nPorque hay miradas que florecen primero en el alma\nantes de llegar al corazón.',
   sub:'XXIV', mediaEvent:null},

  {id:'p10',act:4,position:'bottom',actLabel:'El Reflejo',
   lines:'Y mientras el agua seguía danzando sobre el cristal,\nsonreí sin darme cuenta.\nPorque entendí que algunos reflejos\nno muestran únicamente quién eres,\nsino todo aquello en lo que puedes convertirte\ncuando alguien decide amarte\ncon la misma ternura con la que el mar\nabraza eternamente su orilla.',
   sub:'XXV', mediaEvent:null},

  /* Fragmento final del Acto 4 — puente hacia el universo */
  {id:'p10b',act:4,position:'center',actLabel:'El Reflejo',
   lines:'Y fue ahí donde dejé de preguntarme si era suficiente,\nporque en la manera en que tú me mirabas\ndescubrí que, por primera vez, ya me sentía en casa.\n\nEntonces levanté la mirada por primera vez...\nsin imaginar que, más allá de aquel cristal,\nel universo entero llevaba todo este tiempo\npreparándose para contarnos su propia historia.',
   sub:'—', mediaEvent:null, isLast:true},
  /* Acto 5 */
  {id:'p11',act:5,position:'center',actLabel:'La Constelación',
   lines:'Cuando el cielo abrió despacio su inmenso corazón,\nlas estrellas empezaron una canción silenciosa.\nBrillaban una a una con un resplandor dulce y salvaje,\ncomo versos que el universo escupía sin maquillaje.\nY entre tanta luz cosiendo la inmensidad del cielo,\nentendí que mi destino ya traía tu recuerdo.',
   sub:'XXVI', mediaEvent:null},

  {id:'p12',act:5,position:'left',actLabel:'La Constelación',
   lines:'Dicen que ninguna estrella ilumina porque sí,\nque cada una guarda un sueño que insiste en vivir.\nQuizá por eso cuando levanto la mirada al firmamento,\nsiempre termino encontrando tu nombre dentro del viento.\nPorque hasta la distancia se vuelve pura mierda sin razón,\ncuando dos almas aprenden a hablar con el corazón.',
   sub:'XXVII', mediaEvent:null},

  {id:'p13',act:5,position:'right',actLabel:'La Constelación',
   lines:'Las estrellas comenzaron a tomarse de la mano,\ndibujando despacio un camino sobre el llano.\nY mi alma hizo lo mismo, recuerdo tras recuerdo,\nguardando cada sonrisa como un pacto sincero.\nCada palabra bonita, cada risa compartida,\nfue formando una constelación que me sostiene la vida.',
   sub:'XXVIII', mediaEvent:null},

  {id:'p14',act:5,position:'center',actLabel:'La Constelación',
   lines:'Ahora entiendo por qué el cielo siempre me revienta el pecho,\nporque cada vez que lo miro siento que vienes derecho.\nLa luna guarda tu calma, las nubes tu bondad inmensa,\ny las estrellas me cuentan historias que nunca empiezan.\nSi algún día el universo dejara de brillar sin control,\nbastaría con tu sonrisa para volver a encenderlo cabrón.',
   sub:'XXIX', mediaEvent:null},

  {id:'p15',act:5,position:'bottom',actLabel:'La Constelación',
   lines:'Aquella noche entendí mirando la inmensidad,\nque el amor no se mide por tiempo ni cantidad.\nSe mide en cada te extraño, en cada cómo estás,\nen las noches donde el silencio se vuelve paz.\nY mientras la constelación seguía naciendo en el cielo,\nmi corazón hizo una promesa,\nelegirme en ti, en cada universo.',
   sub:'XXX', mediaEvent:null},
  /* Acto 6 */
  {id:'p17',act:6,position:'center',actLabel:'La Corriente',
   lines:'Y sin que nadie lo anunciara,\nel cosmos comenzó a volverse cálido.\nLas estrellas que brillaban frías y distantes\nempezaron a latir con la temperatura exacta\nde una tarde que no quieres que termine.\nQuizá el universo siempre supo\nque la eternidad no se mide en luz-años,\nsino en las veces que alguien te elige.',
   sub:'XXXI', mediaEvent:null},

  {id:'p18',act:6,position:'left',actLabel:'La Corriente',
   lines:'Hay algo que nadie te cuenta sobre el amor:\nque no llega con truenos ni señales en el cielo,\nllega en los martes ordinarios,\ncuando de repente notas que la vida\nsabe diferente con alguien al lado.\nQue incluso el silencio compartido\ntiene más peso que mil palabras\ndicha con prisa y sin destino.',
   sub:'XXXII', mediaEvent:null},

  {id:'p19',act:6,position:'right',actLabel:'La Corriente',
   lines:'No necesito que seas perfecto,\nni que lo tengas todo resuelto.\nMe basta con la manera en que me miras\ncuando crees que no me doy cuenta,\ncon esa honestidad tuya que asusta un poco\nporque no estaba acostumbrada\na que alguien me viera de verdad\nsin apartar la mirada.',
   sub:'XXXIII', mediaEvent:null},

  {id:'p20',act:6,position:'center',actLabel:'La Corriente',
   lines:'Hay una corriente suave entre nosotros,\ncomo la que mueve el agua sin que se note.\nNo hace ruido, no pide permiso,\nsolo lleva las cosas al lugar correcto.\nY yo me he dejado llevar,\nno porque no supiera nadar,\nsino porque contigo\nno hay ningún lugar donde no quiera llegar.',
   sub:'XXXIV', mediaEvent:null},

  {id:'p21',act:6,position:'bottom',actLabel:'La Corriente',
   lines:'A veces me pregunto qué hacía yo\ncon todo este tiempo antes de conocerte.\nY no es que antes no viviera,\nes que ahora entiendo lo que es\ntener a alguien que te hace querer\ncontarle hasta lo más pequeño,\nporque sé que vas a escuchar\ncomo si fuera lo más importante del mundo.',
   sub:'XXXV', mediaEvent:null},

  {id:'p22',act:6,position:'center',actLabel:'La Corriente',
   lines:'Dos meses.\nNo es mucho si lo mides en el reloj,\npero en el corazón equivalen\na descubrir un idioma nuevo,\na aprender a respirar distinto,\na saber que hay alguien en el mundo\nque te hace sentir que estás\nexactamente donde deberías estar.',
   sub:'XXXVI', mediaEvent:null},
  /* Acto 7 */
  {id:'p23',act:7,position:'center',actLabel:'El Cielo Abriéndose',
   lines:'Y entonces el cielo se abrió\ncomo siempre lo hacen las cosas hermosas:\nsin aviso, sin permiso,\ncon esa luz que enceguece un poco\ny al mismo tiempo lo muestra todo.\nEl sol no se despedía del día,\nestaba celebrando algo.\nQuizás a nosotros.',
   sub:'XXXVII', mediaEvent:null},

  {id:'p24',act:7,position:'left',actLabel:'El Cielo Abriéndose',
   lines:'Me imagino el mañana\ny no hay una sola imagen\nen la que no aparezcas.\nCafés que aún no hemos tomado,\ncalles que no hemos caminado,\nnoches que todavía no tienen nombre\npero en todas ellas\nhay algo tuyo que lo llena todo.',
   sub:'XXXVIII', mediaEvent:null},

  {id:'p25',act:7,position:'right',actLabel:'El Cielo Abriéndose',
   lines:'No sé lo que viene,\nnadie sabe de verdad lo que viene.\nPero sé que quiero seguir construyendo\neso que solo existe cuando estamos juntos,\neso que ninguno de los dos\npodría haber inventado solo,\neso que todavía no tiene nombre\npero que ya siento como mío.',
   sub:'XXXIX', mediaEvent:null},

  {id:'p26',act:7,position:'center',actLabel:'El Cielo Abriéndose',
   lines:'Hay lugares en el mundo\nque guardan algo de sagrado,\ndonde el aire pesa diferente\ny el tiempo decide detenerse.\nPara mí ese lugar\nno tiene coordenadas en el mapa.\nEs cuando te veo,\ny de repente ya estoy en casa.',
   sub:'XL', mediaEvent:null},

  {id:'p27',act:7,position:'bottom',actLabel:'El Cielo Abriéndose',
   lines:'El horizonte siempre fue\nesa línea que separa lo conocido de lo que no.\nPero contigo aprendí\nque los horizontes no son finales,\nson invitaciones.\nY yo acepto cada una\nmientras tú estés\ndel otro lado esperando.',
   sub:'XLI', mediaEvent:null},

  {id:'p28',act:7,position:'center',actLabel:'El Cielo Abriéndose',
   lines:'En esa orilla donde el agua besa la arena\ncon la ternura de lo que siempre vuelve,\nentendí que el hogar no es un lugar.\nEs una persona que te hace creer\nque incluso el mundo más grande\ncabe entre dos manos,\ncuando esas manos\nson las tuyas.',
   sub:'XLII', mediaEvent:null},
];

const CLIMAX_TEXT =
  `"Gracias por enseñarme\nque nunca necesité ser perfecta\npara sentirme amada.\n\nMientras exista un cielo sobre nosotros,\nmi corazón siempre sabrá\ndónde está su hogar."`;

/* ─────────────────────────────────────────────────────────────
   §3  LIGHTING MANAGER
   Transiciona variables CSS según el acto:
   DeepBlue(1-2) → White(3-4) → Golden(5-6) → Sunset(7) → Night(8)
───────────────────────────────────────────────────────────────── */
const LIGHTING_STATES = {
  deepBlue: {
    bgTop:   [2,  13,  26],
    bgMid:   [4,  20,  40],
    accent:  'rgba(0,212,255,0.12)',
    rayCol:  'rgba(150,235,255,0.5)',
    hudAcc:  'rgba(0,212,255,0.45)',
    hudBar:  'rgba(0,212,255,0.14)',
    fillA:   '#1a6e8a', fillB: '#00d4ff',
  },
  white: {
    bgTop:   [8,  18,  32],
    bgMid:   [14, 30,  55],
    accent:  'rgba(180,220,255,0.14)',
    rayCol:  'rgba(220,240,255,0.55)',
    hudAcc:  'rgba(160,210,255,0.5)',
    hudBar:  'rgba(160,210,255,0.16)',
    fillA:   '#4090c0', fillB: '#a0d4ff',
  },
  /* Acto 3 — turquesa/celeste: vida que despierta */
  turquoise: {
    bgTop:   [2,  22,  38],
    bgMid:   [4,  38,  62],
    accent:  'rgba(0,220,200,0.16)',
    rayCol:  'rgba(80,240,220,0.6)',
    hudAcc:  'rgba(0,220,200,0.55)',
    hudBar:  'rgba(0,220,200,0.18)',
    fillA:   '#008888', fillB: '#00e8d0',
  },
  /* Acto 4 — reflejo: azul profundo con destellos sobre el cristal */
  reflection: {
    bgTop:   [4,  16,  34],
    bgMid:   [6,  26,  52],
    accent:  'rgba(80,180,255,0.18)',
    rayCol:  'rgba(120,210,255,0.55)',
    hudAcc:  'rgba(100,190,255,0.52)',
    hudBar:  'rgba(100,190,255,0.16)',
    fillA:   '#1060a8', fillB: '#60c0ff',
  },
  golden: {
    bgTop:   [14, 10,  5],
    bgMid:   [22, 16,  8],
    accent:  'rgba(255,200,80,0.1)',
    rayCol:  'rgba(255,220,140,0.4)',
    hudAcc:  'rgba(255,200,80,0.5)',
    hudBar:  'rgba(255,200,80,0.16)',
    fillA:   '#c06020', fillB: '#ffd060',
  },
  /* Acto 5 — cosmos: azul profundo, violeta, plateado */
  cosmic: {
    bgTop:   [4,   6,  18],
    bgMid:   [8,  10,  30],
    accent:  'rgba(180,140,255,0.14)',
    rayCol:  'rgba(200,180,255,0.50)',
    hudAcc:  'rgba(200,170,255,0.55)',
    hudBar:  'rgba(180,150,255,0.18)',
    fillA:   '#4030a0', fillB: '#c0a0ff',
  },
  sunset: {
    bgTop:   [20, 8,   3],
    bgMid:   [35, 14,  5],
    accent:  'rgba(255,140,40,0.12)',
    rayCol:  'rgba(255,180,80,0.45)',
    hudAcc:  'rgba(255,140,60,0.5)',
    hudBar:  'rgba(255,140,60,0.16)',
    fillA:   '#a03010', fillB: '#ff8030',
  },
  night: {
    bgTop:   [6,  3,   2],
    bgMid:   [10, 5,   3],
    accent:  'rgba(255,180,80,0.06)',
    rayCol:  'rgba(255,160,60,0.2)',
    hudAcc:  'rgba(255,160,80,0.3)',
    hudBar:  'rgba(255,160,80,0.1)',
    fillA:   '#603020', fillB: '#c06030',
  },
};

const ACT_LIGHTING = [
  'deepBlue',   // Acto 1 — El Silencio
  'deepBlue',   // Acto 2 — La Inmersión
  'turquoise',  // Acto 3 — El Despertar
  'reflection', // Acto 4 — El Reflejo (azul profundo + destellos cristal)
  'cosmic',     // Acto 5 — La Constelación (violeta, plateado, cosmos)
  'golden',     // Acto 6 — La Corriente
  'sunset',     // Acto 7 — El Cielo Abriéndose
  'night',      // Acto 8 — El Hogar
];

/** Interpola entre dos estados de luz y aplica al :root */
function applyLightingState(stateA, stateB, t) {
  const a = LIGHTING_STATES[stateA];
  const b = LIGHTING_STATES[stateB];
  const lerp = (x,y) => x + (y-x)*t;
  const lc   = (ca,cb) => ca.map((v,i)=>Math.round(lerp(v,cb[i])));

  const top = lc(a.bgTop, b.bgTop);
  const mid = lc(a.bgMid, b.bgMid);

  const root = document.documentElement;
  root.style.setProperty('--light-r', top[0]);
  root.style.setProperty('--light-g', top[1]);
  root.style.setProperty('--light-b', top[2]);
  root.style.setProperty('--bg-top', `rgb(${top[0]},${top[1]},${top[2]})`);
  root.style.setProperty('--bg-mid', `rgb(${mid[0]},${mid[1]},${mid[2]})`);
  root.style.setProperty('--light-accent',   t < .5 ? a.accent   : b.accent);
  root.style.setProperty('--light-ray-color',t < .5 ? a.rayCol   : b.rayCol);
  root.style.setProperty('--hud-accent',     t < .5 ? a.hudAcc   : b.hudAcc);
  root.style.setProperty('--hud-bar-bg',     t < .5 ? a.hudBar   : b.hudBar);
  root.style.setProperty('--hud-fill-from',  t < .5 ? a.fillA    : b.fillA);
  root.style.setProperty('--hud-fill-to',    t < .5 ? a.fillB    : b.fillB);
}

/** Llama cada frame con el progreso global */
function tickLighting(progress) {
  const act  = progressToAct(progress);
  const curL = ACT_LIGHTING[act];
  const nexL = ACT_LIGHTING[Math.min(act+1, 7)];
  const start = ACT_TRIGGERS[act];
  const end   = ACT_TRIGGERS[Math.min(act+1,7)] || 1;
  const t     = (progress - start) / (end - start);
  applyLightingState(curL, nexL, Math.max(0, Math.min(1, t)));
}

/* ─────────────────────────────────────────────────────────────
   §4  ESTADO GLOBAL
───────────────────────────────────────────────────────────────── */
const STATE = {
  started:        false,
  autopilot:      true,
  progress:       0,
  currentAct:     -1,
  lastTime:       0,
  animFrame:      null,
  pauseTimer:     null,
  pauseCountdown: null,
  pauseSecsLeft:  0,
  mediaBlocking:  false,
  shownFragments: new Set(),
  fragmentPointers: {},
  poemTimer:      null,
  activeFragment: null,
  audio:          { enabled: false },
  _endScheduled:  false,

  // Mouse para parallax y cristal
  mouse: { x: 0.5, y: 0.5 },         // normalizado 0..1
  mouseTarget: { x: 0.5, y: 0.5 },   // suavizado

  // Parallax offsets calculados cada frame
  parallax: { deep: { x:0,y:0 }, mid: { x:0,y:0 }, fast: { x:0,y:0 } },

  // Flags de secuencias especiales
  glassPanelsOpen: false,
  beachVisible:    false,
  pullbackActive:  false,
  pullbackScale:   1,       // 1 = pantalla completa, 0.4 = encuadrado
  silhouettesVisible: false,
};

/* ─────────────────────────────────────────────────────────────
   §5  REFERENCIAS DOM
───────────────────────────────────────────────────────────────── */
const DOM = {
  introScreen:    document.getElementById('intro-screen'),
  introCanvas:    document.getElementById('intro-canvas'),
  startBtn:       document.getElementById('start-btn'),
  experience:     document.getElementById('experience'),
  hud:            document.getElementById('hud'),
  mainCanvas:     document.getElementById('main-canvas'),
  beachCanvas:    document.getElementById('beach-canvas'),
  lightLayer:     document.getElementById('light-layer'),
  warmLayer:      document.getElementById('warm-layer'),
  glassOverlay:   document.getElementById('glass-overlay'),
  glassReflect:   document.getElementById('glass-reflection'),
  glassPanels:    document.getElementById('glass-panels'),
  beachScene:     document.getElementById('beach-scene'),
  aquariumFrame:  document.getElementById('aquarium-frame'),
  aquariumBorder: null,   // asignado en startExperience (querySelector seguro)
  silhouettes:    document.getElementById('silhouettes'),
  dustLayer:      document.getElementById('dust-layer'),
  poemOverlay:    document.getElementById('poem-overlay'),
  mediaOverlay:   document.getElementById('media-overlay'),
  mediaContainer: document.getElementById('media-container'),
  mediaClose:     document.getElementById('media-close'),
  climaxOverlay:  document.getElementById('climax-overlay'),
  climaxText:     document.getElementById('climax-text'),
  actTransition:  document.getElementById('act-transition'),
  pauseIndicator: document.getElementById('pause-indicator'),
  pauseCount:     document.getElementById('pause-count'),
  progressFill:   document.getElementById('progress-fill'),
  sceneLabel:     document.getElementById('scene-label'),
  actTitle:       document.getElementById('act-title'),
  autopilotBtn:   document.getElementById('autopilot-btn'),
  autoIcon:       document.getElementById('auto-icon'),
  audioBtn:       document.getElementById('audio-btn'),
};

const CTX = { intro: null, main: null, beach: null };

const ACT_NAMES = [
  'I — El Silencio',      'II — La Inmersión',
  'III — El Despertar',   'IV — El Reflejo',
  'V — La Constelación',  'VI — La Corriente',
  'VII — El Cielo',       'VIII — El Hogar',
];

/* ─────────────────────────────────────────────────────────────
   §6  ENTIDADES VISUALES (Canvas)
───────────────────────────────────────────────────────────────── */
class Bubble {
  constructor(w, h) { this.reset(w, h, true); }
  reset(w, h, init=false) {
    this.x  = Math.random()*w;
    this.y  = init ? Math.random()*h : h+8;
    this.r  = Math.random()*4+1.5;
    this.vy = -(Math.random()*.55+.18);
    this.vx = (Math.random()-.5)*.28;
    this.alpha = Math.random()*.45+.18;
    this.wo = Math.random()*Math.PI*2;
    this.ws = Math.random()*.03+.01;
  }
  update(w, h, mx, my) {
    this.wo += this.ws;
    // Reacción al mouse: burbujas cercanas se desvían ligeramente
    const dx = (mx - this.x/w) * 12;
    const dy = (my - this.y/h) * 8;
    const dist = Math.sqrt(dx*dx+dy*dy);
    const repel = dist < 6 ? (6-dist)/6 : 0;
    this.x += this.vx + Math.sin(this.wo)*.38 + (this.x/w - mx)*repel*.4;
    this.y += this.vy + (this.y/h - my)*repel*.3;
    if (this.y < -20) this.reset(w, h);
  }
  draw(ctx, palette) {
    const col = palette==='warm' ? 'rgba(255,200,120,.7)' : 'rgba(150,230,255,.7)';
    ctx.save();
    ctx.globalAlpha = this.alpha;
    ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
    ctx.strokeStyle=col; ctx.lineWidth=.8; ctx.stroke();
    const g=ctx.createRadialGradient(this.x-this.r*.3,this.y-this.r*.3,0,this.x,this.y,this.r);
    g.addColorStop(0,'rgba(255,255,255,.5)');
    g.addColorStop(1,palette==='warm'?'rgba(255,140,0,.05)':'rgba(0,200,255,.05)');
    ctx.fillStyle=g; ctx.fill();
    ctx.restore();
  }
}

class Mote {
  constructor(w, h) { this.reset(w, h, true); }
  reset(w, h, init=false) {
    this.x  = Math.random()*w;
    this.y  = init ? Math.random()*h : Math.random()*h;
    this.r  = Math.random()*1.4+.5;
    this.vy = -(Math.random()*.14+.04);
    this.vx = (Math.random()-.5)*.09;
    this.alpha = Math.random()*.38+.1;
    this.fl = Math.random()*Math.PI*2;
    this.fs = Math.random()*.02+.005;
  }
  update(w, h, mx, my) {
    this.fl += this.fs;
    // Polvo se desplaza suavemente con el mouse
    this.x  += this.vx + (mx - .5)*.15;
    this.y  += this.vy + (my - .5)*.08;
    if (this.y < -5) this.reset(w, h);
    if (this.x < 0) this.x=w; if (this.x > w) this.x=0;
  }
  draw(ctx, palette) {
    const a   = this.alpha*(.6+.4*Math.sin(this.fl));
    const col = palette==='warm' ? 'rgba(255,220,160,.9)' : 'rgba(180,240,255,.9)';
    ctx.save(); ctx.globalAlpha=a;
    ctx.beginPath(); ctx.arc(this.x,this.y,this.r,0,Math.PI*2);
    ctx.fillStyle=col; ctx.fill();
    ctx.restore();
  }
}

class Jellyfish {
  constructor(w, h) { this.reset(w, h, true); }
  reset(w, h, init=false) {
    this.x  = Math.random()*w;
    this.y  = init ? Math.random()*h : h+100;
    this.r  = Math.random()*34+18;
    this.vy = -(Math.random()*.28+.07);
    this.vx = (Math.random()-.5)*.18;
    this.pu = Math.random()*Math.PI*2;
    this.ps = Math.random()*.024+.014;
    this.te = Math.floor(Math.random()*4)+5;
    const hues=[185,260,310,200,280];
    this.hue   = hues[Math.floor(Math.random()*hues.length)];
    this.alpha = Math.random()*.32+.18;
    this.wo=0; this.ws=(Math.random()-.5)*.009;
    this.currentR = this.r;
  }
  update(w, h) {
    this.pu+=this.ps; this.wo+=this.ws;
    this.currentR = this.r*(1+.11*Math.sin(this.pu));
    this.x += this.vx+Math.sin(this.wo*.5)*.28; this.y+=this.vy;
    if(this.y<-200)this.reset(w,h);
    if(this.x<-100)this.x=w+80; if(this.x>w+100)this.x=-80;
  }
  draw(ctx) {
    ctx.save(); ctx.globalAlpha=this.alpha;
    ctx.translate(this.x,this.y);
    const r=this.currentR;
    const bg=ctx.createRadialGradient(-r*.2,-r*.3,0,0,0,r);
    bg.addColorStop(0,`hsla(${this.hue},80%,85%,.9)`);
    bg.addColorStop(.5,`hsla(${this.hue},70%,60%,.6)`);
    bg.addColorStop(1,`hsla(${this.hue},60%,40%,.1)`);
    ctx.beginPath(); ctx.arc(0,0,r,Math.PI,0); ctx.closePath();
    ctx.fillStyle=bg; ctx.fill();
    ctx.beginPath(); ctx.arc(0,0,r,Math.PI,0);
    ctx.strokeStyle=`hsla(${this.hue},90%,80%,.45)`;
    ctx.lineWidth=1; ctx.stroke();
    for(let i=0;i<this.te;i++){
      const tx=-r*.7+(r*1.4/(this.te-1))*i;
      const len=r*(.8+.4*Math.sin(this.pu+i));
      const wv=Math.sin(this.pu*1.5+i*.9)*5;
      ctx.beginPath(); ctx.moveTo(tx,0);
      ctx.bezierCurveTo(tx+wv,len*.3,tx-wv,len*.6,tx+wv*.5,len);
      ctx.strokeStyle=`hsla(${this.hue},70%,70%,.33)`;
      ctx.lineWidth=.8; ctx.stroke();
    }
    const ig=ctx.createRadialGradient(-r*.15,-r*.2,0,0,-r*.1,r*.5);
    ig.addColorStop(0,`hsla(${this.hue+20},100%,95%,.38)`);
    ig.addColorStop(1,'transparent');
    ctx.beginPath(); ctx.arc(0,-r*.1,r*.6,Math.PI,0); ctx.closePath();
    ctx.fillStyle=ig; ctx.fill();
    ctx.restore();
  }
}

class Fish {
  constructor(w, h) { this.reset(w, h, true); }
  reset(w, h, init=false) {
    this.dir = Math.random()<.5 ? 1 : -1;
    this.x   = this.dir===1 ? -80 : w+80;
    this.y   = init ? h*.3+Math.random()*h*.5 : h*.25+Math.random()*h*.55;
    this.sp  = Math.random()*1.3+.5;
    this.sz  = Math.random()*18+11;
    this.tp  = Math.random()*Math.PI*2;
    this.ts  = Math.random()*.11+.05;
    this.yp  = Math.random()*Math.PI*2;
    this.ya  = Math.random()*17+5;
    this.ys  = Math.random()*.019+.005;
    const cols=[['#ff9040','#ffb870'],['#ffe060','#fff4a0'],['#e8f4ff','#ffffff'],
      ['#50b8ff','#90d8ff'],['#ff80c0','#ffb8d8'],['#a060ff','#c890ff'],['#40e8b0','#90ffda']];
    const c=cols[Math.floor(Math.random()*cols.length)];
    this.c1=c[0]; this.c2=c[1];
    this.alpha=Math.random()*.3+.62;
    this.depth=Math.random();
    if(init) this.x=Math.random()*w;
  }
  update(w, h) {
    this.tp+=this.ts; this.yp+=this.ys;
    this.x+=this.sp*this.dir;
    this.y+=Math.sin(this.yp)*this.ya*.038;
    if(this.dir===1 ? this.x>w+120 : this.x<-120) this.reset(w,h);
  }
  draw(ctx) {
    ctx.save();
    ctx.globalAlpha=this.alpha*(.5+this.depth*.5);
    ctx.translate(this.x,this.y);
    if(this.dir===-1) ctx.scale(-1,1);
    const s=this.sz*(.6+this.depth*.4);
    const tl=Math.sin(this.tp)*s*.4;
    const bg=ctx.createLinearGradient(-s,0,s*.8,0);
    bg.addColorStop(0,this.c1); bg.addColorStop(1,this.c2);
    ctx.beginPath(); ctx.ellipse(0,0,s*.9,s*.37,0,0,Math.PI*2);
    ctx.fillStyle=bg; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-s*.75,0);
    ctx.lineTo(-s*1.35,-s*.34+tl); ctx.lineTo(-s*1.35,s*.34+tl);
    ctx.closePath(); ctx.fillStyle=this.c1; ctx.globalAlpha*=.82; ctx.fill();
    ctx.beginPath(); ctx.moveTo(s*.1,-s*.34);
    ctx.quadraticCurveTo(s*.3,-s*.68,s*.54,-s*.28); ctx.lineTo(s*.1,-s*.34);
    ctx.fillStyle=this.c2; ctx.globalAlpha*=.68; ctx.fill();
    ctx.globalAlpha=.82;
    ctx.beginPath(); ctx.arc(s*.51,-s*.07,s*.1,0,Math.PI*2);
    ctx.fillStyle='#1a1a2e'; ctx.fill();
    ctx.beginPath(); ctx.arc(s*.53,-s*.09,s*.038,0,Math.PI*2);
    ctx.fillStyle='white'; ctx.fill();
    ctx.restore();
  }
}

class Coral {
  constructor(x, y, type) {
    this.x=x; this.y=y; this.type=type;
    this.ph=Math.random()*Math.PI*2;
    this.sp=Math.random()*.014+.005;
    this.sz=Math.random()*38+28;
    const pal=[['#ff5090','#ff90b8'],['#8040ff','#c080ff'],['#00d4c8','#80ffe8'],
      ['#ff8020','#ffc060'],['#4080ff','#80c0ff'],['#ff4060','#ff8090']];
    const p=pal[Math.floor(Math.random()*pal.length)];
    this.c1=p[0]; this.c2=p[1];
  }
  update() { this.ph+=this.sp; }
  drawBranch(ctx) {
    ctx.save(); ctx.translate(this.x,this.y);
    const draw=(len,ang,dep)=>{
      if(dep>4||len<4)return;
      ctx.save(); ctx.rotate(ang+Math.sin(this.ph+dep)*.08);
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-len);
      ctx.strokeStyle=dep===0?this.c1:this.c2;
      ctx.lineWidth=Math.max(.5,3-dep*.6); ctx.globalAlpha=.7-dep*.08; ctx.stroke();
      ctx.translate(0,-len);
      if(dep<3){draw(len*.65,-.35,dep+1);draw(len*.65,.35,dep+1);}
      ctx.restore();
    };
    draw(this.sz,0,0); ctx.restore();
  }
  drawFan(ctx) {
    ctx.save(); ctx.translate(this.x,this.y);
    const sw=Math.sin(this.ph)*.06;
    for(let i=0;i<7;i++){
      const a=-Math.PI*.7+(Math.PI*1.4/6)*i;
      ctx.save(); ctx.rotate(a+sw);
      ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(0,-this.sz);
      ctx.strokeStyle=i%2===0?this.c1:this.c2;
      ctx.lineWidth=1; ctx.globalAlpha=.48; ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  drawAnemone(ctx) {
    ctx.save(); ctx.translate(this.x,this.y);
    for(let i=0;i<8;i++){
      const a=(Math.PI*2/8)*i;
      const sw=Math.sin(this.ph+i*.8)*7;
      const len=this.sz*.68;
      ctx.beginPath(); ctx.moveTo(0,0);
      ctx.bezierCurveTo(
        Math.cos(a)*len*.3+sw,Math.sin(a)*len*.3,
        Math.cos(a)*len*.7+sw*.5,Math.sin(a)*len*.7,
        Math.cos(a)*len,Math.sin(a)*len);
      ctx.strokeStyle=this.c1; ctx.lineWidth=1.4; ctx.globalAlpha=.58; ctx.stroke();
      ctx.beginPath(); ctx.arc(Math.cos(a)*len,Math.sin(a)*len,2.8,0,Math.PI*2);
      ctx.fillStyle=this.c2; ctx.globalAlpha=.78; ctx.fill();
    }
    ctx.restore();
  }
  draw(ctx) {
    if(this.type==='branch')this.drawBranch(ctx);
    else if(this.type==='fan')this.drawFan(ctx);
    else this.drawAnemone(ctx);
  }
}

/* ─────────────────────────────────────────────────────────────
   §7  ENTIDADES — contenedores e inicialización
───────────────────────────────────────────────────────────────── */
const ENT = {
  bubbles:   [],
  motes:     [],
  jellies:   [],
  fish:      [],
  corals:    [],
  lightRays: [],
  stars:     [],      // canvas stars (Acto 4)
};

function initEntities(w, h) {
  ENT.bubbles  = Array.from({length:80},  ()=>new Bubble(w,h));
  ENT.motes    = Array.from({length:110}, ()=>new Mote(w,h));
  ENT.jellies  = Array.from({length:8},   ()=>new Jellyfish(w,h));
  ENT.fish     = Array.from({length:22},  ()=>new Fish(w,h));
  ENT.corals   = [];
  const types  = ['branch','fan','anemone'];
  for(let i=0;i<18;i++){
    const x=(w/18)*i+Math.random()*(w/18);
    const y=h*.88+Math.random()*h*.1;
    ENT.corals.push(new Coral(x,y,types[Math.floor(Math.random()*3)]));
  }
  ENT.lightRays = Array.from({length:7},(_,i)=>({
    x:   w*(.08+i*.13)+(Math.random()-.5)*w*.05,
    w:   Math.random()*78+28,
    al:  Math.random()*.11+.04,
    ph:  Math.random()*Math.PI*2,
    sp:  Math.random()*.008+.003,
  }));
  ENT.stars = Array.from({length:160},()=>({
    x:    Math.random()*w, y:Math.random()*h*.6,
    r:    Math.random()*1.8+.4,
    alpha:Math.random()*.7+.15,
    fl:   Math.random()*Math.PI*2,
    fs:   Math.random()*.025+.008,
    // Acto 5: tono violeta/plateado/blanco-azul aleatorio por estrella
    cosmicHue: Math.random() < 0.5 ? 260+Math.floor(Math.random()*40)   // violeta
              : Math.random() < 0.7 ? 210+Math.floor(Math.random()*30)  // azul-plateado
              : 300+Math.floor(Math.random()*30),                         // lila
  }));
}

/* ── Capa de polvo DIV (Acto 5+) ─────────────────────────────── */
const DUST_POOL = [];

function initDustLayer(w, h, count=60) {
  DOM.dustLayer.innerHTML = '';
  DUST_POOL.length = 0;
  for(let i=0;i<count;i++){
    const el = document.createElement('div');
    const isstar = i < count*0.35;
    el.className = isstar ? 'star-mote' : 'dust-mote';
    const size = isstar
      ? (Math.random()*2.5+.8)
      : (Math.random()*3+1);
    const x = Math.random()*100;
    const y = Math.random()*100;
    const dur  = (Math.random()*6+5).toFixed(1)+'s';
    const del  = (Math.random()*5).toFixed(1)+'s';
    const dx   = ((Math.random()-.5)*20).toFixed(1)+'px';
    const rise = (-(Math.random()*80+40)).toFixed(0)+'px';
    const op   = (Math.random()*.6+.2).toFixed(2);
    el.style.cssText = `
      left:${x}%;top:${y}%;
      width:${size}px;height:${size}px;
      --dur:${dur};--delay:${del};--dx:${dx};--rise:${rise};--op:${op};
    `;
    DOM.dustLayer.appendChild(el);
    DUST_POOL.push(el);
  }
}

/** Cambia el color del polvo según la paleta */
function setDustPalette(warm) {
  DUST_POOL.forEach(el=>{
    if(el.classList.contains('dust-mote')){
      el.classList.toggle('warm', warm);
    }
  });
}

/** Muestra / oculta la capa de polvo con fade */
function setDustVisible(visible) {
  DOM.dustLayer.style.opacity = visible ? '1' : '0';
  DOM.dustLayer.style.transition = 'opacity 2s ease';
}

/* ─────────────────────────────────────────────────────────────
   §8  RENDERIZADO CANVAS PRINCIPAL
───────────────────────────────────────────────────────────────── */

function lerpColor(a, b, t) { return Math.round(a+(b-a)*Math.max(0,Math.min(1,t))); }

function warmFactor(progress) {
  const start = ACT_TRIGGERS[6] || .8;
  return Math.max(0, Math.min(1, (progress-(start-.08))/.16));
}

function progressToAct(progress) {
  let act=0;
  for(let i=ACT_TRIGGERS.length-1;i>=0;i--){
    if(progress>=ACT_TRIGGERS[i]){act=i;break;}
  }
  return act;
}

function drawBackground(ctx, w, h, progress, act) {
  const wf=warmFactor(progress);
  // Usa las vars CSS del LightingManager
  const bgTop = getComputedStyle(document.documentElement).getPropertyValue('--bg-top').trim()
    || `rgb(2,13,26)`;
  const bgMid = getComputedStyle(document.documentElement).getPropertyValue('--bg-mid').trim()
    || `rgb(4,20,40)`;

  const bg=ctx.createLinearGradient(0,0,0,h);
  bg.addColorStop(0, act===0 ? `rgba(0,0,0,${Math.min(1,progress/ACT_TRIGGERS[1])})` : bgTop);
  bg.addColorStop(.55, bgMid);
  bg.addColorStop(1,'rgb(1,4,8)');
  ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);

  // Brillo ambiental
  if(act!==7){
    const gx=w*.5, gy=h*.6;
    const gr=ctx.createRadialGradient(gx,gy,0,gx,gy,w*.75);
    gr.addColorStop(0, wf<.5 ? 'rgba(0,180,220,.1)' : `rgba(255,140,60,${.08+wf*.1})`);
    gr.addColorStop(1,'transparent');
    ctx.fillStyle=gr; ctx.fillRect(0,0,w,h);

    // Acto 3 — brillo turquesa adicional que crece durante el acto
    if(act===2) {
      const a3progress = (progress - ACT_TRIGGERS[2]) / (ACT_TRIGGERS[3] - ACT_TRIGGERS[2]);
      const a3t = Math.max(0, Math.min(1, a3progress));
      const tg = ctx.createRadialGradient(w*.5, h*.7, 0, w*.5, h*.5, w*.65);
      tg.addColorStop(0, `rgba(0,220,190,${0.06 + a3t * 0.1})`);
      tg.addColorStop(.4, `rgba(0,180,200,${0.04 + a3t * 0.06})`);
      tg.addColorStop(1, 'transparent');
      ctx.fillStyle=tg; ctx.fillRect(0,0,w,h);
      const sg = ctx.createLinearGradient(0,0,0,h*.4);
      sg.addColorStop(0, `rgba(80,200,230,${0.03 + a3t * 0.07})`);
      sg.addColorStop(1,'transparent');
      ctx.fillStyle=sg; ctx.fillRect(0,0,w,h*.4);
    }

    // Acto 4 — ondas de reflejo deslizándose sobre el cristal
    if(act===3) {
      const a4t = (progress - ACT_TRIGGERS[3]) / (ACT_TRIGGERS[4] - ACT_TRIGGERS[3]);
      const rippleTime = STATE.lastTime * 0.0008;
      // 3 ondas horizontales de luz con velocidades distintas
      for(let i = 0; i < 3; i++) {
        const waveY = h * (0.22 + i * 0.28) + Math.sin(rippleTime * (0.7 + i * 0.3)) * h * 0.04;
        const waveAlpha = (0.04 + i * 0.015) * Math.max(0.3, Math.min(1, a4t * 2));
        const wg = ctx.createLinearGradient(0, waveY - 30, 0, waveY + 30);
        wg.addColorStop(0,   'transparent');
        wg.addColorStop(0.5, `rgba(100,190,255,${waveAlpha})`);
        wg.addColorStop(1,   'transparent');
        ctx.fillStyle = wg;
        ctx.fillRect(0, waveY - 30, w, 60);
      }
      // Reflejo diagonal — simula la superficie del cristal iluminada
      const rg = ctx.createLinearGradient(0, 0, w * 0.6, h * 0.5);
      rg.addColorStop(0,   'transparent');
      rg.addColorStop(0.3, `rgba(140,210,255,${0.03 + Math.sin(rippleTime * 0.5) * 0.02})`);
      rg.addColorStop(0.6, `rgba(80,160,220,${0.02})`);
      rg.addColorStop(1,   'transparent');
      ctx.fillStyle = rg; ctx.fillRect(0,0,w,h);
    }

    // Acto 5 — universo emergente: nebulosas + vía láctea difusa
    if(act===4) {
      const a5t = Math.max(0, Math.min(1,
        (progress - ACT_TRIGGERS[4]) / (ACT_TRIGGERS[5] - ACT_TRIGGERS[4])
      ));
      const cosTime = STATE.lastTime * 0.00035;

      // Nebulosa central — violeta / índigo pulsante
      const ng = ctx.createRadialGradient(w * 0.5, h * 0.38, 0, w * 0.5, h * 0.38, w * 0.55);
      ng.addColorStop(0,   `rgba(120,80,220,${0.06 + a5t * 0.08})`);
      ng.addColorStop(0.35,`rgba(80,50,180,${0.04 + a5t * 0.05})`);
      ng.addColorStop(0.7, `rgba(40,20,100,${0.03})`);
      ng.addColorStop(1,   'transparent');
      ctx.fillStyle = ng; ctx.fillRect(0, 0, w, h);

      // Nebulosa secundaria — plateada / azul hielo (desplazada)
      const ng2 = ctx.createRadialGradient(
        w * (0.3 + Math.sin(cosTime * 0.4) * 0.06), h * 0.55, 0,
        w * 0.3, h * 0.55, w * 0.40
      );
      ng2.addColorStop(0,   `rgba(180,200,255,${0.04 + a5t * 0.06})`);
      ng2.addColorStop(0.5, `rgba(100,140,220,${0.02 + a5t * 0.03})`);
      ng2.addColorStop(1,   'transparent');
      ctx.fillStyle = ng2; ctx.fillRect(0, 0, w, h);

      // Nebulosa terciaria — rosácea (detalle de profundidad)
      const ng3 = ctx.createRadialGradient(w * 0.75, h * 0.28, 0, w * 0.75, h * 0.28, w * 0.30);
      ng3.addColorStop(0,   `rgba(200,120,200,${0.03 + a5t * 0.04})`);
      ng3.addColorStop(0.5, `rgba(140,80,160,${0.02})`);
      ng3.addColorStop(1,   'transparent');
      ctx.fillStyle = ng3; ctx.fillRect(0, 0, w, h);

      // Vía láctea: banda diagonal de polvo plateado
      ctx.save();
      ctx.globalAlpha = 0.03 + a5t * 0.05;
      const mwGrad = ctx.createLinearGradient(0, h * 0.6, w, h * 0.1);
      mwGrad.addColorStop(0,   'transparent');
      mwGrad.addColorStop(0.2, `rgba(200,210,255,0.5)`);
      mwGrad.addColorStop(0.45,`rgba(240,240,255,0.8)`);
      mwGrad.addColorStop(0.7, `rgba(200,210,255,0.5)`);
      mwGrad.addColorStop(1,   'transparent');
      ctx.filter = 'blur(22px)';
      ctx.fillStyle = mwGrad;
      ctx.fillRect(0, 0, w, h);
      ctx.filter = 'none';
      ctx.restore();
    }
    // Acto 6 — corriente cálida: el cosmos se tiñe de oro al acercarse al horizonte
    if(act===5) {
      const a6t = Math.max(0, Math.min(1,
        (progress - ACT_TRIGGERS[5]) / (ACT_TRIGGERS[6] - ACT_TRIGGERS[5])
      ));
      // Nebulosa dorada que crece desde el centro hacia arriba
      const gn = ctx.createRadialGradient(w * 0.5, h * 0.65, 0, w * 0.5, h * 0.4, w * 0.6);
      gn.addColorStop(0,   `rgba(255,200,80,${0.04 + a6t * 0.08})`);
      gn.addColorStop(0.4, `rgba(220,150,40,${0.03 + a6t * 0.05})`);
      gn.addColorStop(1,   'transparent');
      ctx.fillStyle = gn; ctx.fillRect(0, 0, w, h);
      // Horizonte dorado difuso en la base
      const hg = ctx.createLinearGradient(0, h * 0.6, 0, h);
      hg.addColorStop(0,   'transparent');
      hg.addColorStop(0.5, `rgba(255,180,60,${0.03 + a6t * 0.06})`);
      hg.addColorStop(1,   `rgba(200,120,30,${0.05 + a6t * 0.08})`);
      ctx.fillStyle = hg; ctx.fillRect(0, 0, w, h);
    }
  }

  // Brillo ambiental del Acto 8 (noche cálida)
  if(act===7){
    const cl=ctx.createRadialGradient(w*.5,h*.5,0,w*.5,h*.5,h*.55);
    cl.addColorStop(0,'rgba(255,200,100,.06)');
    cl.addColorStop(.5,'rgba(255,100,30,.03)');
    cl.addColorStop(1,'transparent');
    ctx.fillStyle=cl; ctx.fillRect(0,0,w,h);
  }
}

function drawLightRaysCanvas(ctx, w, h, act, wf) {
  if(act===0||act===7) return;

  // Acto 3: multiplicador de intensidad que crece con el progreso del acto
  const isAct3   = act === 2;
  const act3prog = isAct3
    ? Math.max(0, Math.min(1, (STATE.progress - ACT_TRIGGERS[2]) / (ACT_TRIGGERS[3] - ACT_TRIGGERS[2])))
    : 0;
  const act3boost = isAct3 ? (1 + act3prog * 1.4) : 1;   // hasta 2.4× más brillante

  ENT.lightRays.forEach(ray=>{
    ray.ph += ray.sp * (isAct3 ? 1.25 : 1);  // rayos se mueven más rápido en acto 3
    const sw = Math.sin(ray.ph) * .08;
    const am = (.7 + .3*Math.sin(ray.ph*1.3)) * act3boost;
    ctx.save();
    ctx.globalAlpha = Math.min(0.55, ray.al * am * (act===1 ? .4 : 1));
    ctx.translate(ray.x + Math.sin(ray.ph*.4)*18, 0);
    ctx.rotate(sw);

    // Color de los rayos: turquesa en Acto 3, violeta en Acto 5, cálido en actos 7+, cyan por defecto
    let rTop, rMid;
    if(isAct3) {
      rTop = `rgba(60,230,210,${0.5 + act3prog * 0.15})`;
      rMid = `rgba(0,200,190,${0.22 + act3prog * 0.08})`;
    } else if(act === 4) {
      // Acto 5: rayos violeta-plateado que simulan luz cósmica
      const a5t = Math.max(0, Math.min(1,
        (STATE.progress - ACT_TRIGGERS[4]) / (ACT_TRIGGERS[5] - ACT_TRIGGERS[4])
      ));
      rTop = `rgba(${lerpColor(150,190,a5t)},${lerpColor(235,170,a5t)},255,0.45)`;
      rMid = `rgba(${lerpColor(80,120,a5t)},${lerpColor(200,140,a5t)},255,0.20)`;
    } else if(act === 5) {
      // Acto 6: rayos dorados cálidos — cosmos que cede al atardecer
      const a6t = Math.max(0, Math.min(1,
        (STATE.progress - ACT_TRIGGERS[5]) / (ACT_TRIGGERS[6] - ACT_TRIGGERS[5])
      ));
      rTop = `rgba(255,${lerpColor(200,160,a6t)},${lerpColor(100,40,a6t)},0.42)`;
      rMid = `rgba(255,${lerpColor(160,120,a6t)},60,0.18)`;
    } else if(wf > .5) {
      rTop = `rgba(255,${lerpColor(235,160,wf)},${lerpColor(255,60,wf)},.45)`;
      rMid = 'rgba(255,140,60,.2)';
    } else {
      rTop = 'rgba(150,235,255,.45)';
      rMid = 'rgba(80,200,255,.2)';
    }

    const grad=ctx.createLinearGradient(0,0,0,h*.75);
    grad.addColorStop(0,   rTop);
    grad.addColorStop(.45, rMid);
    grad.addColorStop(1,   'transparent');
    ctx.beginPath();
    ctx.moveTo(-ray.w*.3,0); ctx.lineTo(ray.w*.3,0);
    ctx.lineTo(ray.w*.7,h*.75); ctx.lineTo(-ray.w*.7,h*.75);
    ctx.closePath(); ctx.fillStyle=grad; ctx.fill();
    ctx.restore();
  });
}

function drawStarsCanvas(ctx, w, h, intensity, act) {
  if(intensity<=0) return;
  const isCosmic = act === 4;
  ENT.stars.forEach(s=>{
    s.fl+=s.fs;
    const a=s.alpha*intensity*(.5+.5*Math.sin(s.fl));
    ctx.save(); ctx.globalAlpha=a;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
    // Acto 5: estrellas con tinte violeta/plateado según tamaño
    let starCol;
    if(isCosmic) {
      if(s.r > 1.5)       starCol = `hsla(${s.cosmicHue||270},70%,90%,.95)`;
      else if(s.r > 1.0)  starCol = `hsla(${s.cosmicHue||220},60%,85%,.95)`;
      else                starCol = 'rgba(230,230,255,.95)';
    } else {
      starCol = 'rgba(220,240,255,.95)';
    }
    ctx.fillStyle=starCol; ctx.fill();
    if(s.r>1.3){
      const crossCol = isCosmic ? `hsla(${s.cosmicHue||270},50%,85%,.3)` : 'rgba(200,230,255,.3)';
      ctx.strokeStyle=crossCol; ctx.lineWidth=.5;
      ctx.beginPath(); ctx.moveTo(s.x-s.r*3,s.y); ctx.lineTo(s.x+s.r*3,s.y); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(s.x,s.y-s.r*3); ctx.lineTo(s.x,s.y+s.r*3); ctx.stroke();
    }
    // Acto 5: halo difuso en estrellas grandes
    if(isCosmic && s.r > 1.6) {
      const hg = ctx.createRadialGradient(s.x,s.y,0,s.x,s.y,s.r*5);
      hg.addColorStop(0, `hsla(${s.cosmicHue||270},80%,90%,${0.15*a})`);
      hg.addColorStop(1, 'transparent');
      ctx.globalAlpha = a * 0.5;
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r*5,0,Math.PI*2);
      ctx.fillStyle=hg; ctx.fill();
    }
    ctx.restore();
  });
}

/**
 * Dibuja líneas tenues conectando estrellas cercanas — constelaciones efímeras.
 * Solo en el Acto 5, con intensidad creciente.
 */
function drawConstellationLines(ctx, w, h, intensity) {
  if(intensity <= 0) return;
  // Tomar solo las estrellas grandes como nodos de constelación
  const nodes = ENT.stars.filter(s => s.r > 1.4);
  ctx.save();
  for(let i = 0; i < nodes.length; i++) {
    for(let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      const dx = a.x - b.x, dy = a.y - b.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      const maxDist = w * 0.18;
      if(dist > maxDist) continue;
      const alpha = intensity * (1 - dist / maxDist) * 0.22
        * (0.5 + 0.5 * Math.sin(a.fl + b.fl));
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = 'rgba(200,185,255,1)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawSeafloor(ctx, w, h, wf) {
  const fy=h*.87;
  const s=ctx.createLinearGradient(0,fy,0,h);
  if(wf<.5){
    s.addColorStop(0,'rgba(20,60,100,.9)');
    s.addColorStop(.3,'rgba(15,40,70,1)');
    s.addColorStop(1,'rgba(4,13,26,1)');
  } else {
    s.addColorStop(0,`rgba(${lerpColor(20,60,wf)},${lerpColor(60,35,wf)},${lerpColor(100,20,wf)},.92)`);
    s.addColorStop(1,'rgba(4,8,12,1)');
  }
  ctx.fillStyle=s;
  ctx.beginPath(); ctx.moveTo(0,fy);
  for(let x=0;x<=w;x+=40) ctx.lineTo(x,fy+Math.sin(x*.025)*8+Math.sin(x*.011)*5);
  ctx.lineTo(w,h); ctx.lineTo(0,h); ctx.closePath(); ctx.fill();
  [{x:w*.12,y:fy+5,rx:38,ry:22},{x:w*.35,y:fy,rx:55,ry:30},
   {x:w*.55,y:fy+2,rx:68,ry:38},{x:w*.75,y:fy,rx:44,ry:24},
   {x:w*.9,y:fy+4,rx:34,ry:17}].forEach(r=>{
    const rg=ctx.createRadialGradient(r.x-r.rx*.2,r.y-r.ry*.2,0,r.x,r.y,r.rx);
    rg.addColorStop(0,wf>.5?'rgba(70,40,20,.95)':'rgba(30,70,110,.95)');
    rg.addColorStop(1,'rgba(5,10,18,.95)');
    ctx.beginPath(); ctx.ellipse(r.x,r.y,r.rx,r.ry,0,0,Math.PI*2);
    ctx.fillStyle=rg; ctx.fill();
  });
}

function drawVignette(ctx, w, h, act) {
  const darkEdge = act===0||act===7 ? 'rgba(1,3,6,.95)' : 'rgba(1,5,12,.75)';
  const v=ctx.createRadialGradient(w/2,h/2,h*.18,w/2,h/2,h*.92);
  v.addColorStop(0,'transparent');
  v.addColorStop(.62,'rgba(1,8,18,.22)');
  v.addColorStop(1,darkEdge);
  ctx.fillStyle=v; ctx.fillRect(0,0,w,h);
  const bh=h*.054;
  ctx.fillStyle='rgba(1,4,10,.9)';
  ctx.fillRect(0,0,w,bh); ctx.fillRect(0,h-bh,w,bh);
}

/**
 * Dibuja una estela cósmica detrás del pez — como polvo estelar de una galaxia.
 * sourceEl: fish entity, t: intensidad 0..1
 */
function drawFishCosmicTrail(ctx, fish, t) {
  if(t <= 0) return;
  const trailLen = 8 + Math.floor(t * 14);
  const stepX    = fish.sp * fish.dir * -1;  // dirección opuesta al movimiento
  ctx.save();
  for(let i = 1; i <= trailLen; i++) {
    const tx  = fish.x + stepX * i * 1.8;
    const ty  = fish.y;
    const frac= i / trailLen;
    const a   = t * (1 - frac) * 0.35;
    const r   = fish.sz * (1 - frac * 0.6) * 0.15 + 0.5;
    // Mezcla color del pez con violeta/plateado cósmico
    const hue  = Math.random() < 0.5 ? 260 : 200;
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(tx, ty + (Math.random() - 0.5) * fish.sz * 0.3, r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${hue}, 70%, 85%, 1)`;
    ctx.fill();
  }
  ctx.restore();
}

/**
 * Transforma la medusa en una constelación — sus tentáculos se convierten en
 * brazos estelares y el domo en un núcleo galáctico pulsante.
 * t: 0=medusa normal, 1=constelación pura
 */
function drawJellyfishConstellation(ctx, jelly, t) {
  if(t <= 0) { jelly.draw(ctx); return; }
  // Si t < 1: blend entre medusa normal y constelación
  if(t < 1) jelly.draw(ctx);

  ctx.save();
  ctx.globalAlpha = t;
  ctx.translate(jelly.x, jelly.y);

  const r     = jelly.currentR;
  const pulse = 0.85 + 0.15 * Math.sin(jelly.pu * 1.4);

  // Núcleo: destello central brillante
  const coreG = ctx.createRadialGradient(0, -r * 0.1, 0, 0, -r * 0.1, r * 0.45 * pulse);
  coreG.addColorStop(0,   `hsla(${jelly.hue + 40},90%,96%,0.9)`);
  coreG.addColorStop(0.3, `hsla(${jelly.hue},80%,80%,0.55)`);
  coreG.addColorStop(0.7, `hsla(${jelly.hue - 20},70%,60%,0.2)`);
  coreG.addColorStop(1,   'transparent');
  ctx.beginPath();
  ctx.arc(0, -r * 0.1, r * 0.45 * pulse, 0, Math.PI * 2);
  ctx.fillStyle = coreG;
  ctx.fill();

  // Halo exterior nebuloso
  const haloG = ctx.createRadialGradient(0, 0, r * 0.3, 0, 0, r * 1.1);
  haloG.addColorStop(0,   'transparent');
  haloG.addColorStop(0.6, `hsla(${jelly.hue},65%,70%,${0.06 * t})`);
  haloG.addColorStop(1,   'transparent');
  ctx.globalAlpha = t * jelly.alpha;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.1, 0, Math.PI * 2);
  ctx.fillStyle = haloG;
  ctx.fill();

  // Brazos estelares — líneas que parten del centro hacia afuera
  const arms = 5 + Math.floor(jelly.te * 0.6);
  ctx.globalAlpha = t * jelly.alpha * 0.7;
  for(let i = 0; i < arms; i++) {
    const angle  = (Math.PI * 2 / arms) * i + jelly.pu * 0.3;
    const armLen = r * (0.8 + 0.4 * Math.sin(jelly.pu + i));
    const nx     = Math.cos(angle) * armLen;
    const ny     = Math.sin(angle) * armLen;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(nx, ny);
    ctx.strokeStyle = `hsla(${jelly.hue + i * 15},80%,85%,1)`;
    ctx.lineWidth   = 0.6;
    ctx.stroke();
    // Estrellita al final del brazo
    ctx.beginPath();
    ctx.arc(nx, ny, 1.5 + Math.sin(jelly.pu + i) * 0.8, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${jelly.hue},90%,95%,1)`;
    ctx.fill();
  }

  ctx.restore();
}

function renderMainCanvas(time) {
  if(!CTX.main) return;
  const ctx=CTX.main;
  const w=window.innerWidth, h=window.innerHeight;
  const act=STATE.currentAct;
  const progress=STATE.progress;
  const wf=warmFactor(progress);
  const palette=wf>.5?'warm':'cold';
  const mx=STATE.mouse.x, my=STATE.mouse.y;

  ctx.clearRect(0,0,w,h);

  // Intensidad de estrellas: crece en Acto 4 (puente), plena en Acto 5, se apaga en Acto 6+
  const starIntensity =
    act===3 ? Math.min(1,(progress-ACT_TRIGGERS[3])/(ACT_TRIGGERS[4]-ACT_TRIGGERS[3])*2)
    : act===4 ? 1.0
    : act===5 ? Math.max(0, 1 - (progress-ACT_TRIGGERS[5])/(ACT_TRIGGERS[6]-ACT_TRIGGERS[5])*2.5)
    : 0;

  // Factor cósmico: 0 al entrar al Acto 5, 1 a mitad del acto
  const cosmicT = act===4
    ? Math.max(0, Math.min(1, (progress-ACT_TRIGGERS[4])/(ACT_TRIGGERS[5]-ACT_TRIGGERS[4]) * 2.2))
    : act > 4 ? 0 : 0;

  drawBackground(ctx,w,h,progress,act);
  drawLightRaysCanvas(ctx,w,h,act,wf);
  if(starIntensity>0) drawStarsCanvas(ctx,w,h,starIntensity,act);
  if(act===4 && starIntensity>0.3) drawConstellationLines(ctx,w,h,(starIntensity-0.3)/0.7);

  if(act!==0){
    drawSeafloor(ctx,w,h,wf);
    ENT.corals.forEach(c=>{c.update();c.draw(ctx);});
    ENT.motes.forEach(m=>{m.update(w,h,mx,my);m.draw(ctx,palette);});
    ENT.bubbles.forEach(b=>{b.update(w,h,mx,my);b.draw(ctx,palette);});

    if(act===4) {
      // Acto 5: peces dejan estela cósmica, medusas se convierten en constelaciones
      ENT.fish.filter(f=>f.depth<.5).forEach(f=>{
        f.update(w,h);
        drawFishCosmicTrail(ctx, f, cosmicT);
        f.draw(ctx);
      });
      ENT.jellies.forEach(j=>{ j.update(w,h); drawJellyfishConstellation(ctx, j, cosmicT); });
      ENT.fish.filter(f=>f.depth>=.5).forEach(f=>{
        f.update(w,h);
        drawFishCosmicTrail(ctx, f, cosmicT);
        f.draw(ctx);
      });
    } else {
      ENT.fish.filter(f=>f.depth<.5).forEach(f=>{f.update(w,h);f.draw(ctx);});
      ENT.jellies.forEach(j=>{j.update(w,h);j.draw(ctx);});
      ENT.fish.filter(f=>f.depth>=.5).forEach(f=>{f.update(w,h);f.draw(ctx);});
    }
  } else {
    ENT.motes.forEach(m=>{m.update(w,h,mx,my);m.draw(ctx,'cold');});
    ENT.bubbles.slice(0,20).forEach(b=>{b.update(w,h,mx,my);b.draw(ctx,'cold');});
  }
  drawVignette(ctx,w,h,act);
}

/* ─────────────────────────────────────────────────────────────
   §9  PARALLAX + CRISTAL (mouse)
───────────────────────────────────────────────────────────────── */

/** Actualiza el mouse suavizado y calcula offsets parallax */
function tickParallax() {
  const t = .06; // factor de suavizado
  STATE.mouse.x += (STATE.mouseTarget.x - STATE.mouse.x) * t;
  STATE.mouse.y += (STATE.mouseTarget.y - STATE.mouse.y) * t;

  const mx = STATE.mouse.x - .5;  // -0.5 .. 0.5
  const my = STATE.mouse.y - .5;

  // Capa profunda: movimiento muy lento (parallax lento)
  STATE.parallax.deep.x = mx * -8;
  STATE.parallax.deep.y = my * -5;
  // Capa media: canvas no se mueve (las entidades ya reaccionan al mouse)
  // Capa rápida: polvo DIV se mueve levemente (via CSS transform)

  // Aplicar parallax al fondo profundo
  DOM.experience.querySelector && applyDeepParallax();

  // Actualizar reflejo del cristal (sigue al mouse)
  // En el Acto 4: amplitud mayor + ondulación autónoma del agua
  const isAct4    = STATE.currentAct === 3;
  const waveTime  = STATE.lastTime * 0.001;
  const waveOffX  = isAct4 ? Math.sin(waveTime * 0.7) * 18 : 0;
  const waveOffY  = isAct4 ? Math.cos(waveTime * 0.5) * 12 : 0;
  const rxAmp     = isAct4 ? 55 : 30;
  const ryAmp     = isAct4 ? 38 : 20;
  const rx = mx * rxAmp + waveOffX;
  const ry = my * ryAmp + waveOffY;
  DOM.glassReflect.style.transform = `translate(${rx}px, ${ry}px)`;

  // En el Acto 4: el glass-overlay se vuelve más visible
  if(isAct4) {
    const a4t = Math.max(0, Math.min(1,
      (STATE.progress - ACT_TRIGGERS[3]) / (ACT_TRIGGERS[4] - ACT_TRIGGERS[3])
    ));
    DOM.glassOverlay.style.opacity = (0.7 + a4t * 0.3).toFixed(2);
  } else {
    DOM.glassOverlay.style.opacity = '1';
  }

  // Mover ligeramente la capa de luz CSS
  const lx = mx * 12;
  DOM.lightLayer.style.transform = `translateX(${lx}px)`;

  // Polvo DIV: parallax rápido
  DOM.dustLayer.style.transform =
    `translate(${mx*-22}px, ${my*-14}px)`;
}

function applyDeepParallax() {
  const { x, y } = STATE.parallax.deep;
  const el = document.getElementById('layer-deep');
  if(el) el.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
}

/* ─────────────────────────────────────────────────────────────
   §10  PLAYA JAPONESA (canvas de la playa, Actos 7–8)
───────────────────────────────────────────────────────────────── */
const beachWaves = [];

function initBeachWaves(w, h) {
  beachWaves.length = 0;
  const seaTop = h * .62, seaBot = h * .72;
  for(let i=0; i<6; i++){
    beachWaves.push({
      y:      seaTop + (seaBot-seaTop)/6 * i,
      phase:  Math.random()*Math.PI*2,
      speed:  .008 + Math.random()*.006,
      amp:    2 + Math.random()*3,
      alpha:  .08 + Math.random()*.12,
    });
  }
}

function renderBeachCanvas() {
  if(!CTX.beach || !STATE.beachVisible) return;
  const ctx=CTX.beach;
  const w=window.innerWidth, h=window.innerHeight;
  ctx.clearRect(0,0,w,h);

  // Ondas suaves del mar
  beachWaves.forEach(wave=>{
    wave.phase += wave.speed;
    ctx.save();
    ctx.globalAlpha = wave.alpha;
    ctx.strokeStyle = 'rgba(255,200,100,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for(let x=0; x<=w; x+=4){
      const y = wave.y + Math.sin(x*.012 + wave.phase)*wave.amp
                       + Math.sin(x*.007 + wave.phase*.7)*wave.amp*.5;
      x===0 ? ctx.moveTo(x,y) : ctx.lineTo(x,y);
    }
    ctx.stroke();
    ctx.restore();
  });

  // Reflejo del sol en el agua (línea brillante horizontal)
  const sunX = w*.5;
  const refY = h*.65;
  const refGrad = ctx.createLinearGradient(sunX-80,refY,sunX+80,refY);
  refGrad.addColorStop(0,'transparent');
  refGrad.addColorStop(.4,'rgba(255,220,120,.4)');
  refGrad.addColorStop(.6,'rgba(255,240,160,.6)');
  refGrad.addColorStop(1,'transparent');
  ctx.fillStyle=refGrad;
  ctx.fillRect(sunX-80, refY-1, 160, 2);
}

/* ─────────────────────────────────────────────────────────────
   §11  PULLBACK REVEAL — "The Reveal" del Acto 8
───────────────────────────────────────────────────────────────── */

/**
 * Arranca la secuencia de pullback:
 * 1. El main-canvas se encoge al 40% central
 * 2. Aparece el marco del acuario
 * 3. Las siluetas entran desde los lados
 */
function startPullbackReveal() {
  if(STATE.pullbackActive) return;
  STATE.pullbackActive = true;

  const w = window.innerWidth;
  const h = window.innerHeight;

  // Calcular dimensiones del acuario encuadrado (40% de la pantalla)
  const aqW = Math.round(w * .46);
  const aqH = Math.round(aqW * .62);  // ratio 16:10

  // Animar el canvas principal con CSS transform (no afecta al DPR)
  const canvas = DOM.mainCanvas;
  canvas.style.transition = 'transform 2.5s cubic-bezier(.77,0,.175,1), opacity 2.5s ease';
  canvas.style.transformOrigin = 'center center';
  canvas.style.transform = `scale(${aqW/w}, ${aqH/h})`;

  // Animar también las capas de luz y cálida para que se encojan con el acuario
  [DOM.lightLayer, DOM.warmLayer].forEach(el=>{
    el.style.transition='transform 2.5s cubic-bezier(.77,0,.175,1)';
    el.style.transformOrigin='center center';
    el.style.transform=`scale(${aqW/w}, ${aqH/h})`;
  });

  // Mostrar marco del acuario
  const border = DOM.aquariumBorder;
  if(border){
    border.style.setProperty('--aq-w', aqW+'px');
    border.style.setProperty('--aq-h', aqH+'px');
    border.style.width  = aqW+'px';
    border.style.height = aqH+'px';
  }
  DOM.aquariumFrame.classList.add('visible');

  // Activar el canvas de la playa de fondo
  STATE.beachVisible = true;
  DOM.beachScene.style.zIndex = '1';   // detrás del acuario encogido
  DOM.beachScene.classList.add('visible');

  // Siluetas: después de 1.5s del inicio del pullback
  setTimeout(()=>{
    DOM.silhouettes.classList.add('visible');
    STATE.silhouettesVisible = true;
  }, 1500);
}

/** Fade-out final — solo queda la luz respirando y el texto */
function startFinalFadeout(onDone) {
  // Oscurecer todo excepto el climax-overlay
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:fixed;inset:0;z-index:85;
    background:#000;opacity:0;
    transition:opacity 4s ease;pointer-events:none;
  `;
  document.body.appendChild(overlay);
  requestAnimationFrame(()=> requestAnimationFrame(()=>{
    overlay.style.opacity = '.92';
  }));
  setTimeout(()=>{
    if(typeof onDone==='function') onDone();
    // Eliminar después de la transición
    setTimeout(()=> overlay.remove(), 4200);
  }, 4000);
}

/* ─────────────────────────────────────────────────────────────
   §12  SISTEMA DE POEMA
───────────────────────────────────────────────────────────────── */
function getFragmentsForAct(actIndex) {
  return POEM_FRAGMENTS.filter(f=>f.act===actIndex+1);
}

function progressInAct(act, globalProgress) {
  const start=ACT_TRIGGERS[act];
  const end=act<ACT_TRIGGERS.length-1?ACT_TRIGGERS[act+1]:1;
  return Math.max(0,Math.min(1,(globalProgress-start)/(end-start)));
}

function tryShowNextFragment() {
  const act=STATE.currentAct;
  const frags=getFragmentsForAct(act);
  if(!frags.length) return;
  if(STATE.fragmentPointers[act]===undefined) STATE.fragmentPointers[act]=0;
  const pointer=STATE.fragmentPointers[act];
  if(pointer>=frags.length) return;
  if(STATE.activeFragment) return;
  const threshold=(pointer+1)/(frags.length+1);
  const relProg=progressInAct(act,STATE.progress);
  if(relProg>=threshold){
    const frag=frags[pointer];
    STATE.fragmentPointers[act]=pointer+1;
    if(frag.mediaEvent) pauseForMedia(frag.mediaEvent,()=>showPoemFragment(frag));
    else showPoemFragment(frag);
  }
}

function showPoemFragment(frag) {
  clearPoemOverlay();
  const isWarm    = STATE.currentAct >= 6;
  const isAct2    = STATE.currentAct === 1;
  const isAct3    = STATE.currentAct === 2;
  const isAct4    = STATE.currentAct === 3;
  const isAct5    = STATE.currentAct === 4;
  const isAct6    = STATE.currentAct === 5;
  const isAct7    = STATE.currentAct === 6;
  const isLast    = frag.isLast === true;
  const el = document.createElement('div');
  el.className = [
    'poem-fragment',
    `pos-${frag.position}`,
    isAct2 ? 'act2' : '',
    isAct3 ? 'act3' : '',
    isAct4 ? 'act4' : '',
    isAct4 && isLast ? 'act4-last' : '',
    isAct5 ? 'act5' : '',
    isAct6 ? 'act6' : '',
    isAct7 ? 'act7' : '',
  ].filter(Boolean).join(' ');
  el.dataset.id  = frag.id;
  el.dataset.act = frag.act;   // usado por el selector CSS
  el.innerHTML = `
    <span class="poem-act${isWarm?' warm':''}">${frag.actLabel}</span>
    <span class="poem-line${isWarm?' warm':''}">${frag.lines.split('\n').join('<br>')}</span>
    <span class="poem-sub">${frag.sub}</span>
  `;
  DOM.poemOverlay.appendChild(el);
  requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('visible')));
  STATE.activeFragment = el;
  clearTimeout(STATE.poemTimer);

  // Fragmento final del Acto 4: ráfaga especial de destellos de cristal
  if(isAct4 && isLast) {
    // Primera ráfaga al aparecer
    setTimeout(() => triggerGlassEffect('burst'), 400);
    // Segunda ráfaga más suave a mitad del display
    setTimeout(() => triggerGlassEffect('ambient'), 3200);
    // Tercera ráfaga antes de desaparecer (como despedida)
    setTimeout(() => triggerGlassEffect('burst'), 6500);
  }

  // Fragmentos largos (Actos 1, 2 y 5) necesitan más tiempo de lectura
  const lineCount   = frag.lines.split('\n').length;
  const displayTime = lineCount > 5
    ? Math.min(lineCount * 1900, 15000)  // ~1.9s por línea, máx 15s
    : FRAGMENT_DISPLAY_MS;

  STATE.poemTimer = setTimeout(()=>{
    if(STATE.activeFragment===el){hidePoemFragment(el);STATE.activeFragment=null;}
  }, displayTime);
}

function hidePoemFragment(el) {
  if(!el) return;

  // Efecto de partículas de luz al desvanecerse (Actos 2–7)
  if(STATE.currentAct === 1) spawnTextParticles(el, 'cyan');
  if(STATE.currentAct === 2) spawnTextParticles(el, 'turquoise');
  if(STATE.currentAct === 3) spawnTextParticles(el, 'reflection');
  if(STATE.currentAct === 4) spawnTextParticles(el, 'stellar');
  if(STATE.currentAct === 5) spawnTextParticles(el, 'golden');
  if(STATE.currentAct === 6) spawnTextParticles(el, 'amber');

  el.classList.remove('visible'); el.classList.add('hiding');
  setTimeout(()=>{ if(el.parentNode) el.remove(); }, 2000);
}

/**
 * Genera partículas de luz que nacen desde el fragmento
 * y flotan hacia arriba disolviéndose, como texto que se vuelve agua/polvo estelar.
 * palette: 'cyan' | 'turquoise' | 'reflection' | 'stellar'
 */
function spawnTextParticles(sourceEl, palette = 'cyan') {
  const rect = sourceEl.getBoundingClientRect();
  if(!rect.width) return;

  const isTurq    = palette === 'turquoise';
  const isRefl    = palette === 'reflection';
  const isStellar = palette === 'stellar';
  const isGolden  = palette === 'golden';
  const isAmber   = palette === 'amber';

  const count =
    isAmber   ? 44 :
    isGolden  ? 38 :
    isStellar ? 55 :
    isRefl    ? 48 :
    isTurq    ? 36 : 22;
  const centerX = rect.left + rect.width  * 0.5;
  const centerY = rect.top  + rect.height * 0.5;

  // El fragmento final del Acto 4 genera el doble de partículas
  const isLastFrag = sourceEl.classList.contains('act4-last');
  const finalCount = isLastFrag ? count * 2 : count;

  for(let i = 0; i < finalCount; i++) {
    const p = document.createElement('div');
    p.className =
      isAmber   ? 'text-particle amber-particle'   :
      isGolden  ? 'text-particle golden-particle'  :
      isRefl    ? 'text-particle refl-particle'    :
      isTurq    ? 'text-particle turq-particle'    :
      isStellar ? 'text-particle stellar-particle' :
      'text-particle';

    const spreadX =
      isAmber  ? 1.15 : isGolden ? 1.05 :
      isStellar ? 1.25 : isRefl ? 1.1 : isTurq ? 0.95 : 0.85;
    const spreadY =
      isAmber  ? 0.95 : isGolden ? 0.88 :
      isStellar ? 1.05 : isRefl ? 0.9 : isTurq ? 0.85 : 0.7;
    const ox     = (Math.random() - 0.5) * rect.width  * spreadX;
    const oy     = (Math.random() - 0.5) * rect.height * spreadY;
    // Acto 5: mezcla de polvo fino (pequeño) y estrellas (grande)
    let size;
    if(isStellar) {
      size = Math.random() < 0.25
        ? (Math.random() * 4 + 3).toFixed(1)
        : (Math.random() * 2 + 0.8).toFixed(1);
    } else if(isAmber) {
      // Ámbar: brasas — mezcla de pequeñas y medianas
      size = Math.random() < 0.3
        ? (Math.random() * 3.5 + 2.5).toFixed(1)
        : (Math.random() * 2   + 1.0).toFixed(1);
    } else if(isGolden) {
      size = (Math.random() * 3.5 + 1.0).toFixed(1);
    } else {
      size = (Math.random() * (isRefl ? 5 : isTurq ? 4.5 : 3) + 1.2).toFixed(1);
    }
    const dur =
      (Math.random() * (isAmber ? 2.8 : isGolden ? 2.4 : isStellar ? 3.2 : isRefl ? 2.6 : isTurq ? 2.2 : 1.4) + 1.1).toFixed(2);
    const riseY =
      -(Math.random() * (isAmber ? 150 : isGolden ? 130 : isStellar ? 180 : isRefl ? 120 : isTurq ? 140 : 80) + 40).toFixed(0);
    // Ámbar: drift horizontal más amplio — como brasas que se llevan el viento
    const driftX =
      ((Math.random() - 0.5) * (isAmber ? 180 : isGolden ? 140 : isStellar ? 160 : isRefl ? 110 : isTurq ? 70 : 50)).toFixed(0);
    const delay = (Math.random() * (isLastFrag ? 1.2 : 0.8)).toFixed(2);

    // Paleta de colores
    let hue, sat, lum;
    if(isAmber) {
      // Ámbar, naranja, coral ardiente — brasa de atardecer
      const r = Math.random();
      if(r < 0.35) {
        // Naranja puro
        hue = (25 + Math.floor(Math.random() * 20)).toString();
        sat = (Math.random() * 20 + 75).toFixed(0);
        lum = (Math.random() * 15 + 72).toFixed(0);
      } else if(r < 0.65) {
        // Ámbar/dorado intenso
        hue = (40 + Math.floor(Math.random() * 18)).toString();
        sat = (Math.random() * 25 + 70).toFixed(0);
        lum = (Math.random() * 15 + 75).toFixed(0);
      } else if(r < 0.85) {
        // Coral/rojo-anaranjado
        hue = (10 + Math.floor(Math.random() * 18)).toString();
        sat = (Math.random() * 20 + 70).toFixed(0);
        lum = (Math.random() * 12 + 68).toFixed(0);
      } else {
        // Destello blanco-crema (brillo especular)
        hue = '45';
        sat = (Math.random() * 20 + 10).toFixed(0);
        lum = (Math.random() * 10 + 88).toFixed(0);
      }
    } else if(isGolden) {
      // Dorado, amarillo-cálido, crema — transición cosmos→atardecer
      const r = Math.random();
      if(r < 0.45) {
        hue = (45 + Math.floor(Math.random() * 20)).toString();
        sat = (Math.random() * 30 + 65).toFixed(0);
        lum = (Math.random() * 18 + 74).toFixed(0);
      } else if(r < 0.75) {
        hue = (35 + Math.floor(Math.random() * 18)).toString();
        sat = (Math.random() * 25 + 60).toFixed(0);
        lum = (Math.random() * 15 + 72).toFixed(0);
      } else {
        // Crema / blanco cálido
        hue = '50';
        sat = (Math.random() * 25 + 12).toFixed(0);
        lum = (Math.random() * 10 + 86).toFixed(0);
      }
    } else if(isStellar) {
      // Violeta, plateado, blanco-azul y destellos dorados (como estrellas reales)
      const r = Math.random();
      if(r < 0.30) {
        // Violeta/lila — estrellas tipo O/B
        hue = (255 + Math.floor(Math.random() * 45)).toString();
        sat = (Math.random() * 30 + 65).toFixed(0);
        lum = (Math.random() * 15 + 80).toFixed(0);
      } else if(r < 0.55) {
        // Blanco-azulado / plateado — estrellas tipo A
        hue = (210 + Math.floor(Math.random() * 30)).toString();
        sat = (Math.random() * 25 + 15).toFixed(0);
        lum = (Math.random() * 10 + 88).toFixed(0);
      } else if(r < 0.75) {
        // Celeste puro
        hue = (190 + Math.floor(Math.random() * 25)).toString();
        sat = (Math.random() * 30 + 60).toFixed(0);
        lum = (Math.random() * 15 + 75).toFixed(0);
      } else {
        // Dorado tenue — estrellas tipo G (como el sol), raras
        hue = (45 + Math.floor(Math.random() * 20)).toString();
        sat = (Math.random() * 20 + 60).toFixed(0);
        lum = (Math.random() * 15 + 78).toFixed(0);
      }
    } else if(isRefl) {
      // Azul cristal, celeste frío, destellos casi blancos
      // El 20% más brillante simula reflejos especulares del cristal
      const r = Math.random();
      if(r < 0.20) {
        // Destello blanco especular
        hue = (210 + Math.floor(Math.random() * 20)).toString();
        sat = (Math.random() * 20 + 10).toFixed(0);   // casi blanco
        lum = (Math.random() * 10 + 90).toFixed(0);
      } else if(r < 0.60) {
        // Azul cristal frío
        hue = (210 + Math.floor(Math.random() * 25)).toString();
        sat = (Math.random() * 30 + 65).toFixed(0);
        lum = (Math.random() * 20 + 72).toFixed(0);
      } else {
        // Celeste más saturado
        hue = (195 + Math.floor(Math.random() * 20)).toString();
        sat = (Math.random() * 25 + 70).toFixed(0);
        lum = (Math.random() * 18 + 78).toFixed(0);
      }
    } else if(isTurq) {
      // Turquesa, celeste y verde-agua
      const palette3 = ['175', '185', '160', '195'];
      hue = palette3[Math.floor(Math.random() * palette3.length)];
      sat = (Math.random() * 25 + 75).toFixed(0);
      lum = (Math.random() * 20 + 75).toFixed(0);
    } else {
      // Cyan y blanco suave
      hue = Math.random() < 0.6 ? '195' : '220';
      sat = (Math.random() * 30 + 70).toFixed(0);
      lum = (Math.random() * 20 + 75).toFixed(0);
    }

    p.style.cssText = `
      left:   ${(centerX + ox).toFixed(0)}px;
      top:    ${(centerY + oy).toFixed(0)}px;
      width:  ${size}px;
      height: ${size}px;
      --rise:  ${riseY}px;
      --drift: ${driftX}px;
      --dur:   ${dur}s;
      --delay: ${delay}s;
      --hue:   ${hue};
      --sat:   ${sat}%;
      --lum:   ${lum}%;
    `;

    document.body.appendChild(p);
    setTimeout(() => p.remove(), (parseFloat(dur) + parseFloat(delay) + 0.3) * 1000);
  }
}

function clearPoemOverlay() {
  if(STATE.activeFragment){hidePoemFragment(STATE.activeFragment);STATE.activeFragment=null;}
  clearTimeout(STATE.poemTimer);
}

/* ─────────────────────────────────────────────────────────────
   §12b  EFECTOS VISUALES — Destellos de cristal (Acto 4)
───────────────────────────────────────────────────────────────── */

/**
 * Lanza un destello puntual de luz sobre el cristal.
 * Simula el reflejo especular cuando la luz del agua golpea el vidrio.
 */
function spawnGlassFlash(x, y) {
  const el = document.createElement('div');
  el.className = 'glass-flash';
  const size = (Math.random() * 60 + 30).toFixed(0);
  const dur   = (Math.random() * 1.0 + 1.2).toFixed(2);
  const delay = (Math.random() * 0.3).toFixed(2);
  const dx1   = ((Math.random() - 0.5) * 60).toFixed(0);
  const dy1   = (-(Math.random() * 40 + 10)).toFixed(0);
  const dx2   = ((Math.random() - 0.5) * 120).toFixed(0);
  const dy2   = (-(Math.random() * 90 + 30)).toFixed(0);
  const dx3   = ((Math.random() - 0.5) * 180).toFixed(0);
  const dy3   = (-(Math.random() * 140 + 60)).toFixed(0);

  el.style.cssText = `
    left: ${x.toFixed(0)}px; top: ${y.toFixed(0)}px;
    width: ${size}px; height: ${size}px;
    margin-left: -${(size/2).toFixed(0)}px;
    margin-top:  -${(size/2).toFixed(0)}px;
    --gf-dur:   ${dur}s;
    --gf-delay: ${delay}s;
    --gf-dx1: ${dx1}px; --gf-dy1: ${dy1}px;
    --gf-dx2: ${dx2}px; --gf-dy2: ${dy2}px;
    --gf-dx3: ${dx3}px; --gf-dy3: ${dy3}px;
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(),
    (parseFloat(dur) + parseFloat(delay) + 0.4) * 1000);
}

/**
 * Lanza una línea de reflejo que cruza la pantalla horizontalmente
 * (como la luz del sol sobre el agua moviéndose sobre el cristal).
 */
function spawnGlassSweep(yFraction = 0.35) {
  const el    = document.createElement('div');
  el.className = 'glass-sweep';
  const h     = window.innerHeight;
  const angle = ((Math.random() - 0.5) * 8).toFixed(1);
  const thick = (Math.random() * 2 + 0.5).toFixed(1);
  const alpha = (Math.random() * 0.20 + 0.12).toFixed(3);
  const alpha2= (Math.random() * 0.15 + 0.25).toFixed(3);
  const dur   = (Math.random() * 1.2 + 1.8).toFixed(2);
  const delay = (Math.random() * 0.5).toFixed(2);

  el.style.cssText = `
    top: ${(yFraction * h).toFixed(0)}px;
    --gs-h:      ${thick}px;
    --gs-angle:  ${angle}deg;
    --gs-alpha:  ${alpha};
    --gs-alpha2: ${alpha2};
    --gs-blur:   ${(Math.random() * 1.5 + 0.5).toFixed(1)}px;
    --gs-dur:    ${dur}s;
    --gs-delay:  ${delay}s;
  `;
  document.body.appendChild(el);
  setTimeout(() => el.remove(),
    (parseFloat(dur) + parseFloat(delay) + 0.4) * 1000);
}

/**
 * Genera una ráfaga de destellos + barridos de luz.
 * Se llama periódicamente durante el Acto 4 y al mostrar el fragmento final.
 * @param {'ambient'|'burst'} mode
 */
function triggerGlassEffect(mode = 'ambient') {
  const w = window.innerWidth, h = window.innerHeight;

  if(mode === 'burst') {
    // Ráfaga intensa: varios destellos + 2-3 barridos simultáneos
    const flashCount = 6 + Math.floor(Math.random() * 5);
    for(let i = 0; i < flashCount; i++) {
      setTimeout(() => {
        spawnGlassFlash(
          Math.random() * w,
          Math.random() * h * 0.75
        );
      }, i * 80 + Math.random() * 60);
    }
    // 2-3 líneas de barrido escalonadas
    for(let i = 0; i < 3; i++) {
      setTimeout(() => {
        spawnGlassSweep(0.15 + Math.random() * 0.55);
      }, i * 350 + Math.random() * 200);
    }
  } else {
    // Ambiental: 1-3 destellos dispersos
    const count = 1 + Math.floor(Math.random() * 3);
    for(let i = 0; i < count; i++) {
      setTimeout(() => {
        spawnGlassFlash(
          w * (0.1 + Math.random() * 0.8),
          h * (0.1 + Math.random() * 0.65)
        );
      }, i * 180 + Math.random() * 100);
    }
    // Ocasionalmente un barrido suave
    if(Math.random() < 0.4) {
      spawnGlassSweep(0.2 + Math.random() * 0.45);
    }
  }
}

// Timer para los destellos ambientales del Acto 4
let _glassEffectTimer = null;

function startGlassEffects() {
  stopGlassEffects();
  // Primer destello a los 600ms de entrar al acto
  _glassEffectTimer = setTimeout(function scheduleNext() {
    if(STATE.currentAct !== 3) return;  // solo en Acto 4 (índice 3)
    triggerGlassEffect('ambient');
    const nextIn = 1800 + Math.random() * 2400;  // cada 1.8–4.2s
    _glassEffectTimer = setTimeout(scheduleNext, nextIn);
  }, 600);
}

function stopGlassEffects() {
  clearTimeout(_glassEffectTimer);
  _glassEffectTimer = null;
}

function showClimax() {
  clearPoemOverlay();
  DOM.climaxOverlay.classList.remove('hidden');
  DOM.climaxText.innerHTML=CLIMAX_TEXT.split('\n').join('<br>');
  DOM.climaxOverlay.style.opacity='0';
  DOM.climaxOverlay.style.transition='opacity 2.8s ease';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    DOM.climaxOverlay.style.opacity='1';
  }));
  DOM.hud.classList.add('hidden-hud');

  // Después del clímax: fade-out final
  setTimeout(()=> {
    // Fade-out de audio sincronizado con el fade-out visual
    AudioManager.fadeOut(8000);
    startFinalFadeout(()=>{});
  }, 12000);
}

/* ─────────────────────────────────────────────────────────────
   §13  MEDIA OVERLAY
───────────────────────────────────────────────────────────────── */
function pauseForMedia(event, onClose) {
  STATE.mediaBlocking=true;
  pauseAutopilot(false);
  DOM.mediaContainer.innerHTML='';
  if(event.type==='video'){
    const vid=document.createElement('video');
    vid.src=event.src; vid.controls=true; vid.autoplay=true;
    vid.style.cssText='max-width:100%;max-height:75vh;';
    DOM.mediaContainer.appendChild(vid);
    vid.addEventListener('ended',()=>closeMedia(onClose));
  } else {
    const img=document.createElement('img');
    img.src=event.src; img.alt='Contenido especial';
    DOM.mediaContainer.appendChild(img);
  }
  DOM.mediaOverlay.classList.remove('hidden');
  requestAnimationFrame(()=>requestAnimationFrame(()=>DOM.mediaOverlay.classList.add('visible')));
  DOM._mediaHandler=()=>closeMedia(onClose);
  DOM.mediaClose.removeEventListener('click',DOM._mediaHandler);
  DOM.mediaClose.addEventListener('click',DOM._mediaHandler);
}

function closeMedia(onClose) {
  DOM.mediaOverlay.classList.remove('visible');
  setTimeout(()=>{
    DOM.mediaOverlay.classList.add('hidden');
    DOM.mediaContainer.innerHTML='';
    STATE.mediaBlocking=false;
    resumeAutopilot();
    if(typeof onClose==='function') onClose();
  }, 1300);
}

/* ─────────────────────────────────────────────────────────────
   §14  SCENE MANAGER
───────────────────────────────────────────────────────────────── */
function updateSceneManager() {
  const newAct=progressToAct(STATE.progress);

  if(newAct!==STATE.currentAct){
    const prev=STATE.currentAct;
    STATE.currentAct=newAct;
    onActEnter(newAct, prev);
  }

  // Fragmentos narrativos: Acto 1 (idx 0) + Acto 2 (idx 1) + Actos 3–7 (idx 2–6)
  if(STATE.currentAct>=0 && STATE.currentAct<=6) {
    tryShowNextFragment();
  }

  // Clímax Acto 8
  if(STATE.currentAct===7 && !STATE.shownFragments.has('climax')){
    STATE.shownFragments.add('climax');
    // Pullback primero, luego clímax
    startPullbackReveal();
    setTimeout(showClimax, 3500);
  }

  DOM.progressFill.style.width=(STATE.progress*100)+'%';
  DOM.sceneLabel.textContent=ACT_NAMES[STATE.currentAct] || '';
}

function onActEnter(act, prevAct) {
  DOM.actTitle.textContent='Acto '+(act+1);
  triggerActTransition();

  // Rayos CSS
  if(act===0||act===7) DOM.lightLayer.classList.add('rays-off');
  else DOM.lightLayer.classList.remove('rays-off');

  // Capa cálida
  if(act>=6){
    DOM.warmLayer.classList.add('visible');
    setWarmHUD(true);
    setDustPalette(true);
  }

  // Polvo DIV: activar en Acto 5+
  if(act>=4) setDustVisible(true);
  else setDustVisible(false);

  // Acto 7: paneles de cristal deslizándose + playa de fondo
  if(act===6){
    DOM.glassPanels.classList.add('visible');
    setTimeout(()=>{
      DOM.glassPanels.classList.add('open');
      // Playa aparece después de que los paneles abran
      setTimeout(()=>{
        STATE.beachVisible=true;
        DOM.beachScene.classList.add('visible');
      }, 1200);
    }, 400);
  }

  // Acto 2: ya tiene fragmentos propios, solo limpiar el poema anterior
  if(act===1) clearPoemOverlay();

  // Acto 4: activar destellos de cristal
  if(act===3) startGlassEffects();
  else stopGlassEffects();

  // ── Audio ─────────────────────────────────────────────────
  // Acto 1: música arranca 5 s después de entrar, fade-in suave
  if(act===0 && !AudioManager.isPlaying()) {
    setTimeout(()=>{
      // Doble check: seguimos en el acto 1 o ya avanzamos
      if(!AudioManager.isPlaying()) AudioManager.fadeIn();
    }, 5000);
  }
  // Acto 2: si aún no suena (usuario llegó rápido por scroll), arrancamos
  if(act===1 && !AudioManager.isPlaying()) {
    AudioManager.fadeIn(undefined, 3000);
  }

  // Reset puntero de fragmentos
  STATE.fragmentPointers[act]=0;
}

function triggerActTransition() {
  const el=DOM.actTransition;
  el.classList.add('black-in');
  setTimeout(()=>{
    el.classList.remove('black-in'); el.classList.add('black-out');
    setTimeout(()=>el.classList.remove('black-out'), 900);
  }, 500);
}

function setWarmHUD(warm) {
  DOM.actTitle.classList.toggle('warm',warm);
  DOM.progressFill.classList.toggle('warm',warm);
  DOM.sceneLabel.classList.toggle('warm',warm);
  DOM.hud.querySelectorAll('.hud-btn').forEach(b=>b.classList.toggle('warm-btn',warm));
  const bar=document.querySelector('.hud-bar');
  if(bar) bar.classList.toggle('warm',warm);
}

/* ─────────────────────────────────────────────────────────────
   §15  AUTOPILOTO Y PAUSAS
───────────────────────────────────────────────────────────────── */
function pauseAutopilot(withCountdown=true) {
  STATE.autopilot=false;
  DOM.autoIcon.textContent='⏸';
  DOM.autopilotBtn.classList.remove('active');
  clearTimeout(STATE.pauseTimer); clearInterval(STATE.pauseCountdown);
  if(!withCountdown||STATE.mediaBlocking) return;
  STATE.pauseSecsLeft=RESUME_GRACE_S;
  DOM.pauseCount.textContent=STATE.pauseSecsLeft;
  DOM.pauseIndicator.classList.remove('hidden');
  requestAnimationFrame(()=>DOM.pauseIndicator.classList.add('visible'));
  STATE.pauseCountdown=setInterval(()=>{
    STATE.pauseSecsLeft-=1;
    DOM.pauseCount.textContent=STATE.pauseSecsLeft;
    if(STATE.pauseSecsLeft<=0) clearInterval(STATE.pauseCountdown);
  },1000);
  STATE.pauseTimer=setTimeout(resumeAutopilot, RESUME_GRACE_S*1000);
}

function resumeAutopilot() {
  STATE.autopilot=true;
  DOM.autoIcon.textContent='⏵';
  DOM.autopilotBtn.classList.add('active');
  DOM.pauseIndicator.classList.remove('visible');
  setTimeout(()=>DOM.pauseIndicator.classList.add('hidden'),600);
  clearTimeout(STATE.pauseTimer); clearInterval(STATE.pauseCountdown);
}

function toggleAutopilot() {
  STATE.autopilot ? pauseAutopilot(false) : resumeAutopilot();
}

function toggleAudio() {
  const muted = AudioManager.toggleMute();
  STATE.audio.enabled = !muted;
  DOM.audioBtn.classList.toggle('active', !muted);
  // Si la música aún no arrancó y el usuario activa el audio manualmente
  // antes del Acto 2, la iniciamos cuando llegue ese acto.
  // Si ya llegamos al Acto 2+ y la música no está sonando, la arrancamos.
  if (!muted && !AudioManager.isPlaying() && STATE.currentAct >= 1) {
    AudioManager.fadeIn();
  }
}

let lastScrollTime=0;

function onUserInteraction(delta=0) {
  if(!STATE.started) return;
  if(STATE.autopilot){
    pauseAutopilot(true);
  } else {
    clearTimeout(STATE.pauseTimer); clearInterval(STATE.pauseCountdown);
    STATE.pauseSecsLeft=RESUME_GRACE_S;
    DOM.pauseCount.textContent=STATE.pauseSecsLeft;
    STATE.pauseCountdown=setInterval(()=>{
      STATE.pauseSecsLeft-=1;
      DOM.pauseCount.textContent=STATE.pauseSecsLeft;
      if(STATE.pauseSecsLeft<=0) clearInterval(STATE.pauseCountdown);
    },1000);
    STATE.pauseTimer=setTimeout(resumeAutopilot, RESUME_GRACE_S*1000);
  }
  if(delta!==0&&!STATE.mediaBlocking){
    STATE.progress=Math.max(0,Math.min(1,STATE.progress+delta*.00022));
  }
}

function onWheel(e) {
  e.preventDefault();
  const now=Date.now();
  if(now-lastScrollTime<16) return;
  lastScrollTime=now;
  onUserInteraction(e.deltaY);
}

let _touchStartY=0;
function onTouchStart(e){ _touchStartY=e.touches[0].clientY; }
function onTouchMove(e){
  e.preventDefault();
  const dy=_touchStartY-e.touches[0].clientY;
  _touchStartY=e.touches[0].clientY;
  onUserInteraction(dy*3.5);
}

function onMouseMove(e){
  STATE.mouseTarget.x = e.clientX/window.innerWidth;
  STATE.mouseTarget.y = e.clientY/window.innerHeight;
}

/* ─────────────────────────────────────────────────────────────
   §16  LOOP PRINCIPAL
───────────────────────────────────────────────────────────────── */
function mainLoop(timestamp) {
  const delta=timestamp-(STATE.lastTime||timestamp);
  STATE.lastTime=timestamp;

  // Avance del autopiloto
  if(STATE.autopilot&&!STATE.mediaBlocking){
    STATE.progress=Math.min(1,STATE.progress+AUTOPILOT_SPEED*delta);
  }

  // LightingManager
  tickLighting(STATE.progress);

  // Parallax + cristal
  tickParallax();

  // Scene manager
  updateSceneManager();

  // Renderizado canvas principal
  renderMainCanvas(timestamp);

  // Renderizado playa
  renderBeachCanvas();

  // Fin de experiencia
  if(STATE.progress>=1){
    STATE.progress=1;
    if(!STATE._endScheduled){
      STATE._endScheduled=true;
      setTimeout(resetExperience, 8000);
    }
  }

  STATE.animFrame=requestAnimationFrame(mainLoop);
}

/* ─────────────────────────────────────────────────────────────
   §17  RESET
───────────────────────────────────────────────────────────────── */
function resetExperience() {
  STATE.progress=0; STATE.currentAct=-1;
  STATE._endScheduled=false; STATE.pullbackActive=false;
  STATE.beachVisible=false; STATE.silhouettesVisible=false;
  STATE.shownFragments.clear(); STATE.fragmentPointers={};
  STATE.activeFragment=null; STATE.mediaBlocking=false;

  DOM.poemOverlay.innerHTML='';
  DOM.climaxOverlay.classList.add('hidden');
  DOM.climaxOverlay.style.opacity='0';
  DOM.mediaOverlay.classList.add('hidden');
  DOM.mediaOverlay.classList.remove('visible');
  DOM.mediaContainer.innerHTML='';
  DOM.lightLayer.classList.add('rays-off');
  DOM.warmLayer.classList.remove('visible');
  DOM.glassPanels.classList.remove('visible','open');
  DOM.beachScene.classList.remove('visible');
  DOM.aquariumFrame.classList.remove('visible');
  DOM.silhouettes.classList.remove('visible');
  DOM.hud.classList.remove('hidden-hud');

  // Restaurar canvas al 100%
  DOM.mainCanvas.style.transform='';
  DOM.mainCanvas.style.transition='';
  [DOM.lightLayer,DOM.warmLayer].forEach(el=>{
    el.style.transform=''; el.style.transition='';
  });

  setWarmHUD(false);
  stopGlassEffects();
  // Detener audio en el reset
  AudioManager.fadeOut(2000);
  resumeAutopilot();
}

/* ─────────────────────────────────────────────────────────────
   §18  INTRO ANIMADO
───────────────────────────────────────────────────────────────── */
const _introP=[];

function initIntroParticles() {
  const w=window.innerWidth, h=window.innerHeight;
  for(let i=0;i<95;i++){
    _introP.push({
      x:Math.random()*w, y:Math.random()*h,
      r:Math.random()*2+.5,
      vx:(Math.random()-.5)*.38, vy:-(Math.random()*.28+.08),
      alpha:Math.random()*.48+.18,
      hue:Math.random()<.55?195:265,
    });
  }
}

function animateIntro() {
  if(STATE.started) return;
  const ctx=CTX.intro;
  if(!ctx){ requestAnimationFrame(animateIntro); return; }
  const w=DOM.introCanvas.width/(window.devicePixelRatio||1);
  const h=DOM.introCanvas.height/(window.devicePixelRatio||1);
  ctx.clearRect(0,0,w,h);
  const bg=ctx.createLinearGradient(0,0,0,h);
  bg.addColorStop(0,'#010810'); bg.addColorStop(.6,'#020d1a'); bg.addColorStop(1,'#010610');
  ctx.fillStyle=bg; ctx.fillRect(0,0,w,h);
  _introP.forEach(p=>{
    p.x+=p.vx; p.y+=p.vy;
    if(p.y<-5){p.y=h+5;p.x=Math.random()*w;}
    if(p.x<0)p.x=w; if(p.x>w)p.x=0;
    ctx.save(); ctx.globalAlpha=p.alpha;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`hsla(${p.hue},78%,70%,1)`; ctx.fill(); ctx.restore();
  });
  const cg=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.min(w,h)*.44);
  cg.addColorStop(0,'rgba(0,170,220,.055)'); cg.addColorStop(.5,'rgba(80,40,160,.04)'); cg.addColorStop(1,'transparent');
  ctx.fillStyle=cg; ctx.fillRect(0,0,w,h);
  requestAnimationFrame(animateIntro);
}

/* ─────────────────────────────────────────────────────────────
   §19  RESIZE
───────────────────────────────────────────────────────────────── */
function resizeCanvases() {
  const dpr=window.devicePixelRatio||1;
  const w=window.innerWidth, h=window.innerHeight;
  [[DOM.introCanvas,'intro'],[DOM.mainCanvas,'main'],[DOM.beachCanvas,'beach']].forEach(([cv,key])=>{
    if(!cv||!CTX[key]) return;
    cv.width=w*dpr; cv.height=h*dpr;
    cv.style.width=w+'px'; cv.style.height=h+'px';
    CTX[key].setTransform(1,0,0,1,0,0);
    CTX[key].scale(dpr,dpr);
  });
  if(STATE.started){
    initEntities(w,h);
    initBeachWaves(w,h);
  }
}

/* ─────────────────────────────────────────────────────────────
   §20  ARRANQUE E INICIALIZACIÓN
───────────────────────────────────────────────────────────────── */
function startExperience() {
  STATE.started=true;
  DOM.introScreen.classList.add('fade-out');

  setTimeout(()=>{
    DOM.experience.classList.remove('hidden');
    DOM.aquariumBorder = document.querySelector('.aquarium-border'); // seguro ahora

    const w=window.innerWidth, h=window.innerHeight;
    initEntities(w,h);
    initBeachWaves(w,h);
    initDustLayer(w,h,60);
    setDustVisible(false);  // oculto hasta Acto 5

    // Punteros
    for(let i=0;i<8;i++) STATE.fragmentPointers[i]=0;

    // Estado inicial
    DOM.lightLayer.classList.add('rays-off');
    DOM.dustLayer.style.opacity='0';

    requestAnimationFrame(mainLoop);
  }, 2000);
}

/* ─────────────────────────────────────────────────────────────
   §21  AUDIO MANAGER
   The Marías — Cariño
   · Arranca en Acto 2 (índice 1) con fade-in suave (~4s)
   · Volumen máximo: 0.72 durante los actos narrativos
   · Fade-out gradual en Acto 8 clímax (~8s) hasta silencio total
   · El botón ♫ del HUD permite silenciar / restaurar
───────────────────────────────────────────────────────────────── */
const AudioManager = (() => {
  // Configuración
  const TRACK_SRC      = 'The marias-cariño.mp3';
  const VOL_MAX        = 0.72;   // volumen de crucero
  const FADE_IN_MS     = 4000;   // duración del fade-in al arrancar
  const FADE_OUT_MS    = 8000;   // duración del fade-out final
  const FADE_STEP_MS   = 80;     // intervalo de cada paso del fade

  let audio      = null;
  let fadeTimer  = null;
  let _muted     = false;
  let _volBefore = VOL_MAX;      // volumen antes de silenciar

  /** Crea el elemento <audio> a partir del tag en el HTML */
  function _getAudio() {
    if (audio) return audio;
    audio = document.getElementById('bg-music');
    if (!audio) {
      // Fallback: crear dinámicamente si el tag no existe
      audio = document.createElement('audio');
      audio.id   = 'bg-music';
      audio.loop = true;
      audio.src  = TRACK_SRC;
      document.body.appendChild(audio);
    }
    return audio;
  }

  /** Cancela cualquier fade en curso */
  function _clearFade() {
    clearInterval(fadeTimer);
    fadeTimer = null;
  }

  /**
   * Sube el volumen gradualmente desde 0 hasta targetVol.
   * @param {number} targetVol  - volumen final (0..1)
   * @param {number} durationMs - tiempo total del fade
   */
  function fadeIn(targetVol = VOL_MAX, durationMs = FADE_IN_MS) {
    const a = _getAudio();
    _clearFade();
    a.volume = 0;

    // Intentar reproducir (requiere interacción del usuario previa)
    a.play().catch(() => {
      // Si el navegador bloquea la reproducción automática,
      // lo reintentamos una vez el usuario interactúe
      const retry = () => {
        a.play().catch(() => {});
        window.removeEventListener('click',     retry);
        window.removeEventListener('touchstart',retry);
        window.removeEventListener('keydown',   retry);
      };
      window.addEventListener('click',     retry, { once: true });
      window.addEventListener('touchstart',retry, { once: true });
      window.addEventListener('keydown',   retry, { once: true });
    });

    const steps   = Math.round(durationMs / FADE_STEP_MS);
    const increment = targetVol / steps;

    fadeTimer = setInterval(() => {
      if (_muted) { _clearFade(); return; }
      a.volume = Math.min(targetVol, a.volume + increment);
      if (a.volume >= targetVol - increment * .5) _clearFade();
    }, FADE_STEP_MS);
  }

  /**
   * Baja el volumen gradualmente hasta 0 y pausa.
   * @param {number} durationMs - tiempo total del fade-out
   * @param {Function} onDone   - callback al terminar
   */
  function fadeOut(durationMs = FADE_OUT_MS, onDone) {
    const a = _getAudio();
    _clearFade();

    const startVol  = a.volume;
    const steps     = Math.round(durationMs / FADE_STEP_MS);
    const decrement = startVol / steps;

    fadeTimer = setInterval(() => {
      a.volume = Math.max(0, a.volume - decrement);
      if (a.volume <= 0) {
        _clearFade();
        a.pause();
        a.currentTime = 0;
        if (typeof onDone === 'function') onDone();
      }
    }, FADE_STEP_MS);
  }

  /** Silencia / restaura sin parar la pista */
  function toggleMute() {
    const a = _getAudio();
    _muted = !_muted;
    _clearFade();
    if (_muted) {
      _volBefore = a.volume;
      // Fade rápido a 0 sin parar
      const steps = Math.round(600 / FADE_STEP_MS);
      const dec   = _volBefore / steps;
      fadeTimer = setInterval(() => {
        a.volume = Math.max(0, a.volume - dec);
        if (a.volume <= 0) _clearFade();
      }, FADE_STEP_MS);
    } else {
      // Fade rápido de vuelta al volumen anterior
      const target = _volBefore || VOL_MAX;
      const steps  = Math.round(600 / FADE_STEP_MS);
      const inc    = target / steps;
      fadeTimer = setInterval(() => {
        a.volume = Math.min(target, a.volume + inc);
        if (a.volume >= target - inc * .5) _clearFade();
      }, FADE_STEP_MS);
    }
    return _muted;
  }

  function isMuted()   { return _muted; }
  function isPlaying() { return audio && !audio.paused; }

  return { fadeIn, fadeOut, toggleMute, isMuted, isPlaying };
})();

/* ─────────────────────────────────────────────────────────────
   §22  REGISTRO DE EVENTOS
───────────────────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', ()=>{

  // Inicializar contextos 2D
  CTX.intro = DOM.introCanvas.getContext('2d');
  CTX.main  = DOM.mainCanvas.getContext('2d');
  CTX.beach = DOM.beachCanvas.getContext('2d');

  resizeCanvases();
  initIntroParticles();
  requestAnimationFrame(animateIntro);

  // Botón de inicio
  DOM.startBtn.addEventListener('click', startExperience);
  document.addEventListener('keydown', e=>{
    if(!STATE.started&&(e.key==='Enter'||e.key===' ')) startExperience();
  });

  // Scroll / touch
  window.addEventListener('wheel',      onWheel,      {passive:false});
  window.addEventListener('touchstart', onTouchStart, {passive:true});
  window.addEventListener('touchmove',  onTouchMove,  {passive:false});

  // Mouse (parallax + cristal)
  window.addEventListener('mousemove', onMouseMove, {passive:true});

  // HUD
  DOM.autopilotBtn.addEventListener('click', toggleAutopilot);
  DOM.audioBtn.addEventListener('click',     toggleAudio);

  // Resize
  window.addEventListener('resize', resizeCanvases);
});
