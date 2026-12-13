// [Claude Code · 2026-12-12] v5.54.0 (plan 37): reglas de Corgo's 77 Collection V3, solo para leer. No cambian ningún cálculo de la app.
// Resumidas en español con palabras propias.

export interface CorgoRule {
  id: string;
  title: string;
  /** Páginas del PDF. */
  pages: string;
  lines: string[];
  table?: { head: string[]; rows: string[][] };
}

export const CORGO_RULES: readonly CorgoRule[] = [
  {
    id: 'roles', title: 'Ajustes de roles (opcionales)', pages: '5-6',
    lines: [
      'Suma los ajustes de roles del Cyberpunk: Edgerunners Mission Kit.',
      'Solo: Damage Deflection también protege el HP de tu Bulletproof Shield. Fumble Recovery cuesta 3 puntos en vez de 4; con 5 puntos, un 1 natural al atacar suma además +1 a ese ataque.',
      'Netrunner: desde Interface 3 conseguís Cyberdecks, hardware y programas Expensive por pieza. Desde Interface 5 los mejorás, fabricás e inventás con Electronics/Security Tech, como un Tech.',
      'Medtech: los Immunosuppressants son un fármaco nuevo, con +2 a Therapy. Desde Medicine 5 mejorás, fabricás e inventás drogas y venenos con Science (Chemistry), como un Tech.',
      'Exec: desde Teamwork 4, un miembro del equipo puede ser un drone. Actúa solo, tira con un Combat Number fijo y no usa Loyalty. No gana IP con la Workstation, y todo lo que ve le llega a tu jefe.',
      'Lawman: el PDF nombra un rol Enforcer, que está en otro documento de Corgo. No está en la app.'
    ],
    table: {
      head: ['Drone de equipo', 'MOVE', 'SP', 'HP', 'Combat Number', 'Trae'],
      rows: [
        ['Stealth Drone', '6', '7', '20', '14', 'Cámara, Optical Camo, Bug Detector, Subdermal Pocket y Very Heavy Pistol con Silencer y 10 balas Armor-Piercing'],
        ['Auditor Drone', '6', '4', '15', '14', 'Cámara, Audio Recorder, Chemical Analyzer, Cyberscanner, MicroOptics, Voice Stress Analyzer, Bug Detector y Very Heavy Melee Weapon'],
        ['Combat Drone', '4', '11', '30', '14', 'Cámara, Targeting Scope, Stun Baton y, a elección, Machine Gun con 40 balas Basic o Heavy Pistol excelente con Pistol Autosear y 26 Armor-Piercing'],
        ['Support Drone', '8', '—', '20', '14', 'Cámara, linterna, Chipware Compartment, pantalla, Radio Scanner, Popup Shield o Gas Jet, Personal Shredder, KibbleWarmer, Tool Hand y Multihypo']
      ]
    }
  },
  {
    id: 'weapons', title: 'Armas: cargadores y accesorios', pages: '7 y 24',
    lines: [
      'Cada accesorio de capacidad suma las balas de la tabla a la capacidad de base del arma.',
      'Las ballestas aceptan accesorios de capacidad, con un solo tipo de flecha cargado.',
      'Un Power Rebuild ocupa 1 sola ranura.',
      'Los accesorios Underbarrel van en cualquier arma a distancia, salvo arcos. El arma de abajo acepta munición especial y sus propios accesorios, pero no los que suman ranuras o daño.',
      'Los accesorios que el arma trae de fábrica no se sacan: solo se cambian por otro equivalente. Los mods de fábrica tampoco.',
      'Para disponibilidad, reparar y fabricar vale la categoría de precio del arma, no su precio.'
    ],
    table: {
      head: ['Arma', 'Extended', 'Drum', 'Belt Box', 'Backpack'],
      rows: [
        ['Pistolas', '+6', '+18', '+38', '+76'],
        ['SMG', '+10', '+20', '+40', '+80'],
        ['Ballesta', '+5', '+11', '+19', '+39'],
        ['Shotgun', '+4', '+12', '+24', '+48'],
        ['Assault Rifle', '+10', '+25', '+50', '+100'],
        ['Machine Gun', '+20', '+40', '+80', '+160'],
        ['Sniper Rifle', '+4', '+8', '+16', '+32'],
        ['Grenade Launcher', '+2', '+4', '+8', '+16'],
        ['Rocket Launcher', '+1', '+2', '+4', '+8']
      ]
    }
  },
  {
    id: 'mods', title: 'Mods de armas', pages: '16',
    lines: [
      'Un solo mod por arma. Lo pone o lo saca un Tech en 1 hora, sin tirada.',
      'No se instala con el arma ya montada en un Cyberarm, un vehículo o un ACPA: va antes.',
      'También va en armas Underbarrel del tipo que el mod acepta.',
      'No cuenta como Tech Upgrade: el arma puede tener las dos cosas.',
      'Si el precio depende del arma, vale el de base con lo que trae de fábrica, sin lo que sumaste vos.'
    ]
  },
  {
    id: 'armor', title: 'Armaduras y escudos', pages: '55 y 58',
    lines: [
      'Accesorios: los que quieras, salvo que el ítem diga otra cosa. Mejoras (Enhancements): una por pieza.',
      'La mejora la pone o la saca un Tech en 1 hora, sin tirada. No cuenta como Tech Upgrade.',
      'Ni accesorios ni mejoras van en armadura implantada, como Skinweave o Subdermal Armor. Las mejoras tampoco van en ACPA ni vehículos.',
      'Si la mejora pide un SP, vale el de la armadura reparada del todo.',
      'Los escudos siguen las mismas reglas, incluso los implantados. El Bulletproof Glass de un vehículo, no.',
      'Opcional: con un escudo con HP en la mano estás a cubierto contra Suppressive Fire, y le podés dar cobertura a 1 persona al lado.'
    ]
  },
  {
    id: 'poison', title: 'Venenos (opcional)', pages: '61',
    lines: ['Si la víctima pasa el Resist Torture/Drugs, el veneno igual le hace la mitad del daño. Se tira primero y después se divide.']
  },
  {
    id: 'cyberware', title: 'Ciberware, sistemas operativos y Corpochrome', pages: '66 y 78',
    lines: [
      'Si una pieza de Corgo se llama igual que una oficial, en su mesa reemplaza a la oficial. En la app quedan las dos.',
      'Un sistema operativo va instalado sobre un implante, como una mejora. Solo podés tener uno.',
      'Con un sistema operativo no podés tener los otros implantes que usan uno: por ejemplo, un Berserk de BioDyne y un Sandevistan, no.',
      'Corpochrome es la versión de marca de un implante: cuesta el doble, sube un escalón de precio y trae 1 mejora de Tech que no cuenta como tal. Un Tech le puede sumar otra.'
    ]
  },
  {
    id: 'netrunning', title: 'Deep Diving y botín de netrunning', pages: '84-85',
    lines: [
      'El Deep Diving de Corgo usa las reglas de otro documento, "A Piece of the RED: Deep Diving", de N. Jolly. Este PDF no las trae, así que tampoco están en la app.',
      'Para decidir qué hay en un archivo robado, tirá 1d6. Los precios son una guía para el GM.'
    ],
    table: {
      head: ['1d6', 'Botín', 'Qué es', 'Precio'],
      rows: [
        ['1', 'Exclusive Blueprints', 'Planos o detalles técnicos que algún Tech quiere', '500 €$'],
        ['2', 'Manifest', 'Lo que entra y sale de un edificio, grupo o transporte ese mes', '100 €$'],
        ['3', 'Bank Records', 'Movimientos de dinero de una empresa o persona', '500 €$'],
        ['4', 'Database', 'Lista de nombres, teléfonos o clientes', '100 €$'],
        ['5', 'Grey Ops', 'Sobornos, chantajes y cajas negras', '1.000 €$'],
        ['6', '[REDACTED]', 'Algo que nadie tenía que ver', 'A criterio del GM']
      ]
    }
  },
  {
    id: 'vehicles', title: 'Vehículos: NewDash y mejoras', pages: '86',
    lines: [
      'Todos los vehículos de Corgo traen NewDash gratis, salvo que la ficha diga lo contrario: tablero en tu visor, GPS, radio y cámara trasera.',
      'Con Neuroport e Interface Plug manejás conectado. El vehículo tiene su propia arquitectura Net de 1 piso: un Control Node DV10.',
      'Si alguien maneja conectado, un Netrunner de afuera tiene que llegar primero al último piso de su Neuroport.',
      'Accesorios: uno de cada tipo, sin límite de cantidad. Mejoras (Enhancements): una por vehículo y una por cada pieza instalada. Las pone un Tech en 1 día, sin tirada.',
      'La Onboard Machine Gun usa la tabla de Autofire de Machine Gun (Interface RED Vol. 5 p.113).',
      'Las armas montadas aceptan accesorios y mods que no ocupen ranura.'
    ]
  },
  {
    id: 'iconics', title: 'Cómo funcionan las Iconics', pages: '121-122',
    lines: [
      'Son piezas únicas que se ganan jugando. No se compran, no se consiguen en la calle y no van en la creación del personaje.',
      'Fabricar una pide su plano (Blueprint). Algunas no tienen plano: las da su dueño, o se las sacás.',
      'Una vez tuya, no se destruye salvo que aceptes antes.',
      'Venderla pide un Fixer con Operator 9 o más. Regalársela a alguien del equipo de un Exec le sube 10 la Loyalty por 1 mes.',
      'Los vehículos traen un rango de Moto sugerido en vez de Nomad Access: es una guía, no un límite. Solo mejoran con tu rango si se los regalás al Motorpool de tu familia.',
      'Corgo recomienda darlas como premio y, en manos enemigas, reservarlas para jefes. Están pensadas para divertir, no para ser parejas.'
    ]
  },
  {
    id: 'iconic-variants', title: 'Versiones Iconic de otras armas', pages: '147-148',
    lines: [
      'Las de las páginas son ejemplos. El GM puede crear otras con estas reglas. Suben 1 categoría de precio sobre el arma original.',
      'PUP (BARGHEST): Iconic y de Calidad Excelente, con hasta 750 €$ en accesorios y mods. Saca 1 SP más. No hay versiones cuerpo a cuerpo.',
      'Svarog (Techtronika): Iconic y de Calidad Excelente. Acepta munición especial, salvo que la original use una sola. Deja Strongly on Fire (4 HP por turno) a quien daña. No se suma a Incendiary.',
      'X-MOD2: Iconic y de Calidad Excelente, como mínimo Very Expensive. Acepta munición especial, suma hasta 1.000 €$ en accesorios, mods o mejoras de Tech, aunque pase sus ranuras, y acepta 1 mod más. No se repite un mod.'
    ]
  },
  {
    id: 'relic', title: 'Relic 2.0: Stability', pages: '125',
    lines: [
      'Vale para alguien vivo con el chip puesto que ya "murió" una vez. Su EMP pasa a llamarse Stability (STAB) y arranca en 10. Para los Checks de Empathy usa el EMP máximo que tenía al crear el personaje.',
      'Cada semana tirás 2d6 y STAB baja ese número. Con menos de 5, son 4d6.',
      'No se recupera. Si pasás un buen tiempo haciendo algo que te haga bien, el GM puede bajar la pérdida de esa semana en 1d6.',
      'Mientras lo tengas, no perdés Humanity ni caés en ciberpsicosis. Sacarlo te mata.',
      'La app no lleva esta cuenta: se hace a mano.'
    ],
    table: {
      head: ['STAB menor que', 'Qué pasa'],
      rows: [
        ['10', 'Sumás 2 puntos a los STATs que quieras, con máximo 10.'],
        ['9', '+2 de Reputation con quienes supieron que casi morís.'],
        ['8', 'Querés vivir a cualquier precio. El GM puede pedirte 1d6 de pérdida de STAB cuando venga al caso: perdés 2 Acciones, tosés sangre y te tambaleás.'],
        ['7', '-2 a los Checks para recordar lo tuyo, +2 para recordar lo de la otra persona.'],
        ['6', 'Subís a 4 dos Skills de la otra persona. A cambio, bajás 4 una Skill tuya que tenga 4 o más.'],
        ['5', 'HP máximo -5. Si en una tirada de 1d6 de pérdida sale 6, quedás inconsciente 1 hora y la otra persona maneja el cuerpo. Después, 5 rondas inconsciente y volvés.'],
        ['4', '+2 a los Checks de lo que la otra persona sabe hacer, también en combate si era mejor que vos.'],
        ['3', 'HP máximo, otros -5. Paranoia, ataques de tos y momentos de debilidad.'],
        ['2', 'Otro -4 para recordar lo tuyo y otro +4 para lo de la otra persona. Subís a 10 una Skill suya. A cambio, bajás 10 una Skill tuya que tenga 4 o más (mínimo 0).'],
        ['1', 'Sentís que el final está cerca y descubrís qué es lo que más querés. La otra persona puede ayudarte o ponerse en contra. Sumás 4 puntos a tus STATs, con máximo 10.'],
        ['0', 'Por cada hora que seguís con vida, HP máximo -5 y el Death Save sube 1 para siempre.']
      ]
    }
  },
  {
    id: 'drones', title: 'Drones en combate', pages: '153',
    lines: [
      'A drones y defensas se les puede hacer Aimed Shot: las "piernas" de uno aéreo son sus propulsores.',
      'Sufren Critical Injuries, salvo Broken Jaw, Collapsed Lung, Concussion, Cracked Skull, Crushed Windpipe, Lost Ear, Spinal Injury, Torn Muscle y Whiplash. Esas se ignoran. Las Environmental Defenses ignoran todas.',
      'Controlado por un Netrunner, un drone puede estar en cualquier punto de su alcance para Jack In. Suelto, sigue la última orden y tira con su Combat Number.',
      'Los drones de Corgo están en el bestiario, con el sello 🧪.'
    ]
  },
  {
    id: 'terms', title: 'Palabras que se repiten', pages: '3-4',
    lines: [
      '"Menos el más bajo": tirás todos los dados y sacás ese antes de sumar.',
      '"Gastás tu movimiento" o parte de él: se decide al empezar el turno.',
      'Si un arma te causa una Critical Injury al dispararla, sufrís el efecto y también su daño extra, con lo que el arma le sume.'
    ]
  }
];
