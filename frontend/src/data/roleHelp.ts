// Qué hace cada habilidad de rol y cuándo se puede usar, en palabras simples. Es resumen del Core; la página está en cada una.
// Las tablas por rango siguen en data/creation/roleRanks.ts. [Claude Code · 2026-12-03]
import type { RoleRankRoleName } from './creation/types';
import type { SoloCombatAwarenessAllocation } from '../types/cyberpunk';

export interface HelpEntry {
  name: string;
  /** Qué hace. */
  what: string;
  /** Cuándo se puede usar y qué gasta. */
  when: string;
  /** Tirada o costo. */
  how?: string;
  /** Límites y detalles que se olvidan. */
  limit?: string;
  /** Qué parte hace la app sola. */
  app?: string;
  page: string;
}
export interface SoloHelpEntry extends HelpEntry { key: keyof SoloCombatAwarenessAllocation }
export interface RoleHelp { ability: HelpEntry; items: HelpEntry[] }

export const SOLO_HELP: SoloHelpEntry[] = [
  {
    key: 'precisionAttack', name: 'Precision Attack',
    what: 'Sumás a todas tus tiradas de ataque.',
    when: 'Siempre, mientras tengas los puntos puestos acá. No gasta nada al usarlo.',
    how: '3 puntos = +1 · 6 puntos = +2 · 9 puntos = +3.',
    app: 'Ya se suma en el botón Atacar.', page: 'Core p.146'
  },
  {
    key: 'spotWeakness', name: 'Spot Weakness',
    what: 'Más daño en tu primer ataque que pegue en el Round. Se suma antes de restar la armadura.',
    when: 'Una vez por Round, en el primer ataque que acierta. Los demás ataques de ese Round no lo llevan.',
    how: '1 punto = +1 al daño.',
    app: 'Se suma solo al tirar el daño. Vuelve a contar cuando tocás "Siguiente Round".', page: 'Core p.146'
  },
  {
    key: 'damageDeflection', name: 'Damage Deflection',
    what: 'Recibís menos daño la primera vez que te lastiman en el Round.',
    when: 'Una vez por Round, con el primer daño que recibís. No gasta ninguna Acción.',
    how: '2 puntos = −1 · 4 = −2 · 6 = −3 · 8 = −4 · 10 = −5.',
    app: 'Se resta solo en "Me pegaron", dentro de Armadura. Vuelve a contar cuando tocás "Siguiente Round".', page: 'Core p.146'
  },
  {
    key: 'initiativeReaction', name: 'Initiative Reaction',
    what: 'Sumás a tu tirada de Iniciativa.',
    when: 'Al empezar la pelea. Poné los puntos antes de tirar la Iniciativa; después podés moverlos a otra cosa gastando una Acción.',
    how: '1 punto = +1 a la Iniciativa.',
    app: 'Se suma en el botón Iniciativa.', page: 'Core p.146'
  },
  {
    key: 'threatDetection', name: 'Threat Detection',
    what: 'Sumás a las tiradas de Perception: ver una emboscada, encontrar a alguien escondido.',
    when: 'Siempre que tires Perception, en combate o afuera.',
    how: '1 punto = +1 a Perception.',
    app: 'Se suma en el botón Perception.', page: 'Core p.146'
  },
  {
    key: 'fumbleRecovery', name: 'Fumble Recovery',
    what: 'Si sacás un 1 en el dado al atacar, no sufrís el fallo crítico.',
    when: 'Siempre que ataques. No vale para tiradas que no son de ataque.',
    how: 'Cuesta 4 puntos. Está prendido o apagado.',
    limit: 'El dado sigue valiendo 1: solo te salvás de tirar de nuevo y restar.',
    app: 'Se aplica en el botón Atacar.', page: 'Core p.146'
  }
];

export const ROLE_HELP: Record<RoleRankRoleName, RoleHelp> = {
  Solo: {
    ability: {
      name: 'Combat Awareness',
      what: 'Tenés tantos puntos como tu rango y los repartís entre seis ventajas de combate.',
      when: 'Podés cambiar el reparto antes de tirar la Iniciativa, en cualquier momento fuera de combate, o en combate gastando tu Acción.',
      limit: 'Si no los cambiás, quedan como estaban.', page: 'Core p.146'
    },
    items: SOLO_HELP
  },
  Netrunner: {
    ability: {
      name: 'Interface',
      what: 'Te deja entrar a las redes (NET Architectures), y define cuántas NET Actions tenés por turno.',
      when: 'En tu turno, a 6 m o menos de un access point y sin una pared en el medio. Entrar (Jack In) gasta 1 NET Action.',
      how: 'Casi todo se tira Interface + 1d10 contra el DV. NET Actions por turno: rango 1 a 3 = 2 · 4 a 6 = 3 · 7 a 9 = 4 · 10 = 5.',
      limit: 'Si te alejás del access point sin hacer Jack Out, te pega todo el Black ICE que encontraste y no destruiste.', page: 'Core pp.147, 198'
    },
    items: [
      { name: 'Scanner', what: 'Encontrás dónde están los access points de la zona.', when: 'Fuera de la red. Es la única que gasta una Acción común y no una NET Action (en 2077 sí es una NET Action, CEMK RB p.25).', how: 'Interface + 1d10: cuanto más alto, más encontrás. Lo decide el GM.', page: 'Core p.199' },
      { name: 'Backdoor', what: 'Rompés un Password que te corta el paso.', when: 'Adentro de la red, frente a un Password. Gasta 1 NET Action.', how: 'Interface + 1d10 contra el DV del Password.', limit: 'Si ya sabés la clave, pasás sin tirar.', page: 'Core p.199' },
      { name: 'Pathfinder', what: 'Ves parte del mapa de la red: qué hay en cada piso, pero no los DV.', when: 'Adentro de la red. Gasta 1 NET Action.', how: 'Interface + 1d10. Ves tantos pisos como tu resultado, o hasta el primer obstáculo con un DV mayor.', page: 'Core pp.199-200' },
      { name: 'Eye-Dee', what: 'Sabés qué es un archivo que encontraste y cuánto vale.', when: 'Adentro de la red, con un File. Gasta 1 NET Action.', how: 'Interface + 1d10 contra el DV del File, si tiene.', limit: 'Copiar el archivo a tu Cyberdeck no gasta NET Action.', page: 'Core pp.198-199' },
      { name: 'Control', what: 'Tomás cosas conectadas a la red: cámaras, torretas, drones, ascensores.', when: 'Adentro de la red, con un Control Node. Tomarlo gasta 1 NET Action, y usar cada cosa conectada gasta otra.', how: 'Interface + 1d10 contra el DV del nodo.', limit: 'Cada nodo se activa una sola vez por turno. Al hacer Jack Out, perdés el control.', page: 'Core p.199' },
      { name: 'Slide', what: 'Te escapás de un Black ICE a un piso vecino.', when: 'Adentro de la red, cuando ya estás peleando con él. Gasta 1 NET Action y se intenta una sola vez por turno.', how: 'Interface + 1d10 contra la Perception del Black ICE + 1d10.', limit: 'No sirve contra Demons, ni para pasar un Password, ni antes de que te ataquen.', page: 'Core p.200' },
      { name: 'Zap', what: 'Ataque básico: 1d6 al REZ de un programa, o directo al cerebro de otro Netrunner.', when: 'Adentro de la red. Gasta 1 NET Action.', how: 'Interface + 1d10 contra la Defense del programa + 1d10, o contra el Interface del Netrunner + 1d10.', page: 'Core p.201' },
      { name: 'Cloak', what: 'Escondés tus huellas y el Virus que hayas dejado.', when: 'Adentro de la red, antes de salir. Gasta 1 NET Action.', how: 'Interface + 1d10. Ese resultado es el DV que otro Netrunner tiene que superar para descubrirte.', limit: 'Si salís sin usarlo, otro Netrunner ve todo lo que hiciste con un Pathfinder.', page: 'Core p.199' },
      { name: 'Virus', what: 'Dejás un cambio que sigue después de irte, con hasta 2 acciones o cambios.', when: 'Solo en el último piso de la red. El GM dice cuántas NET Actions gasta.', how: 'Interface + 1d10 contra el DV que ponga el GM.', limit: 'Es la única forma de que un cambio quede después del Jack Out.', page: 'Core p.200' }
    ]
  },
  Tech: {
    ability: {
      name: 'Maker',
      what: 'Reparás, mejorás, fabricás e inventás cosas. Cada rango de Maker te da 1 rango en dos especialidades distintas.',
      when: 'Field se usa en el momento. Las otras tres llevan de 1 hora a 1 mes o más, según el precio del ítem.',
      how: 'DV y tiempo de Upgrade, Fabrication e Invention: Cheap o Everyday DV 9, 1 hora · Costly DV 13, 6 horas · Premium DV 17, 1 día · Expensive DV 21, 1 semana · Very Expensive DV 24, 2 semanas · Luxury DV 29, 1 mes · Super Luxury DV 29, 1 mes por cada 10.000eb.', page: 'Core pp.147-149'
    },
    items: [
      { name: 'Field Expertise', what: 'Sumás este rango a tus tiradas de reparar (Basic Tech, Cybertech, Electronics, Weaponstech y vehículos) y podés emparchar algo roto al instante.', when: 'La suma, siempre que no sea para otra especialidad de Maker. Emparchar gasta una Acción, también en combate.', how: 'TECH + la skill de reparación + Field + 1d10 contra el DV normal de reparar ese ítem.', limit: 'El parche dura 10 minutos por rango. Después vuelve a estar roto, y no se puede emparchar de nuevo hasta repararlo del todo.', page: 'Core p.147' },
      { name: 'Upgrade Expertise', what: 'Mejorás un ítem: un arma a Excellent, +1 SP, un slot más, que se pueda ocultar, entre otras.', when: 'Fuera de combate, con tiempo y materiales.', how: 'TECH + la skill de reparación + Upgrade + 1d10. Los materiales son de la misma categoría de precio que el ítem.', limit: 'Una sola mejora por ítem. Si fallás, empezás de nuevo, pero no perdés los materiales.', page: 'Core p.148' },
      { name: 'Fabrication Expertise', what: 'Hacés un ítem de cero, del libro o inventado.', when: 'Fuera de combate, con tiempo y materiales.', how: 'TECH + la skill de reparación + Fabrication + 1d10. Los materiales son de una categoría de precio menos que el ítem (Super Luxury: la mitad de su precio).', limit: 'Si fallás, empezás de nuevo, pero no perdés los materiales.', page: 'Core p.148' },
      { name: 'Invention Expertise', what: 'Inventás una mejora o un ítem que no existe.', when: 'Fuera de combate. Primero se lo explicás al GM, que lo aprueba, le pone reglas y precio.', how: 'TECH + la skill de reparación + Invention + 1d10.', limit: 'Como mínimo es Expensive. Esto te da el plano: para tenerlo, hay que hacerlo con Fabrication o Upgrade.', page: 'Core pp.148-149' }
    ]
  },
  Medtech: {
    ability: {
      name: 'Medicine',
      what: 'Curás lo que otros no pueden. Cada rango te da 1 punto para una de tres especialidades.',
      when: 'El punto se pone al subir de rango y queda fijo.',
      limit: 'Solo un Medtech tiene las skills Surgery y Medical Tech.', page: 'Core pp.149-150'
    },
    items: [
      { name: 'Surgery', what: 'Tratás las Critical Injuries más graves e instalás ciberware.', when: 'Fuera de combate: un tratamiento lleva 4 horas.', how: 'TECH + Surgery + 1d10 contra el DV de la herida. Cada punto da 2 niveles de Surgery, hasta 10.', page: 'Core pp.149, 223' },
      { name: 'Pharmaceuticals', what: 'Fabricás fármacos: Antibiotic, Rapidetox, Speedheal, Stim y Surge. Aprendés uno por punto.', when: 'Fabricarlos lleva 1 hora. Aplicar una dosis gasta una Acción, también en combate.', how: 'TECH + Medical Tech + 1d10 contra DV 13, con 200eb de materiales. Salen tantas dosis como tu Medical Tech.', limit: 'Si fallás, perdés los materiales. Si el otro no quiere, hay que pegarle con el Airhypo como ataque de Melee Weapon. Hasta 5 puntos.', page: 'Core pp.149-150' },
      { name: 'Speedheal', what: 'Cura al momento BODY + WILL de HP.', when: 'Gasta una Acción. Una vez por día por persona.', limit: 'No sirve en alguien Mortally Wounded: primero hay que estabilizarlo.', page: 'Core p.150' },
      { name: 'Stim', what: 'Durante 1 hora se ignoran las penalidades de Seriously Wounded.', when: 'Gasta una Acción. Una vez por día por persona.', page: 'Core p.150' },
      { name: 'Rapidetox', what: 'Corta al momento el efecto de una droga, un veneno o un intoxicante.', when: 'Gasta una Acción.', page: 'Core p.150' },
      { name: 'Antibiotic', what: 'Cura 2 HP más por día durante una semana.', when: 'Gasta una Acción. La persona ya tiene que haber empezado su curación natural.', limit: 'Uno a la vez por persona.', page: 'Core p.150' },
      { name: 'Surge', what: 'Se puede estar 24 horas sin dormir y sin penalidades.', when: 'Gasta una Acción. Una vez por semana por persona.', page: 'Core p.150' },
      { name: 'Cryosystem Operation', what: 'Te da equipo para poner gente en estasis: Cryopump desde 1 punto, y acceso a Cryotanks desde 2.', when: 'Lo que tenés depende de los puntos que pusiste.', how: 'Cada punto da también +1 a Medical Tech. Hasta 5 puntos.', page: 'Core p.150' }
    ]
  },
  Rockerboy: {
    ability: {
      name: 'Charismatic Impact',
      what: 'Convertís gente en fans y les pedís favores. Cuanto más rango, más grande el favor.',
      when: 'Solo funciona con fans. No podés hacer fans nuevos en medio de un combate.',
      how: 'Charismatic Impact + 1d10: DV 8 una persona · DV 10 hasta 6 · DV 12 una multitud.', page: 'Core pp.144-145'
    },
    items: [
      { name: 'Hacer fans', what: 'Alguien que no te conocía pasa a ser tu fan.', when: 'Fuera de combate, y si no te detesta. El GM dice quién ya es fan.', how: 'Charismatic Impact + 1d10 contra DV 8, 10 o 12, según cuántos sean.', page: 'Core p.144' },
      { name: 'Pedir un favor', what: 'Tus fans hacen lo mejor que pueden para cumplir lo que pediste.', when: 'Con gente que ya es fan, si el favor entra en lo que permite tu rango. Si es demasiado, falla solo.', how: 'Charismatic Impact + 1d10 contra DV 8, 10 o 12, según cuántos sean.', limit: 'Si fallás, no podés pedirles lo mismo a esos fans por una semana.', page: 'Core p.144' }
    ]
  },
  Media: {
    ability: {
      name: 'Credibility',
      what: 'Te llegan rumores, tenés fuentes y la gente cree lo que publicás.',
      when: 'Los rumores llegan solos. Publicar lo hacés cuando tenés una historia.',
      page: 'Core pp.151-153'
    },
    items: [
      { name: 'Rumores que te llegan', what: 'Te enterás de cosas sin buscarlas.', when: 'Al menos 2 veces por semana, si no estás aislado. Lo tira el GM en secreto.', how: 'Credibility + 1d10. Vago DV 7 · Típico DV 9 · Sustancial DV 11 · Detallado DV 13.', page: 'Core p.151' },
      { name: 'Buscar un rumor', what: 'Salís a averiguar algo.', when: 'Cuando investigás, con Library Search, Conversation, Interrogation u otra skill que sirva.', how: 'STAT + skill + 1d10. Vago DV 13 · Típico DV 15 · Sustancial DV 17 · Detallado DV 21.', page: 'Core p.151' },
      { name: 'Publicar una historia', what: 'Sacás una nota y ves si te creen. El cambio que logra depende de tu rango.', when: 'Cuando tenés la historia. También se tira para saber si una persona puntual te cree.', how: '1d10: te creen si sacás tu Believability o menos. Una prueba clara y verificable suma 1 a la chance; más de 4 pruebas firmes suman 2 más.', limit: 'No se puede gastar LUCK. No podés publicar otra vez sobre lo mismo sin información nueva.', page: 'Core pp.151-152' },
      { name: 'Fuentes', what: 'Gente con la que podés hablar o entrevistar para sacar información.', when: 'Cuando la necesites. Hasta quién llegás depende de tu rango.', page: 'Core pp.151-153' }
    ]
  },
  Exec: {
    ability: {
      name: 'Teamwork',
      what: 'Tu corporación te da ropa, casa, seguro médico y un equipo a tus órdenes.',
      when: 'Cada beneficio llega con un rango y dura mientras trabajes para una corporación.',
      page: 'Core pp.153-157'
    },
    items: [
      { name: 'Team Members', what: 'Empleados con su propia ficha: Bodyguard, Covert Operative, Driver, Netrunner o Technician. Los maneja el GM.', when: 'El primero en rango 3, otro en rango 5 y otro en rango 9.', limit: 'No mejoran sus skills y solo pueden usar Light Armorjack. Si perdés uno, el reemplazo llega la próxima sesión, cuesta 200eb y arranca con Loyalty 1.', page: 'Core p.154' },
      { name: 'Dar una orden', what: 'El GM tira para ver si tu empleado cumple.', when: 'Cada vez que le das una tarea.', how: '1d6: tiene que salir menos que su Loyalty.', limit: 'Si falla, puede negarse, hacerlo mal o volverse en tu contra.', page: 'Core p.154' },
      { name: 'Loyalty', what: 'Cuánto te banca cada empleado. Arranca en 1d6 + 1.', when: 'Cambia durante la sesión, según cómo lo trates.', how: 'Sube: elogiarlo +1 · bono de 200eb o defenderlo ante la gerencia +4 · 20% de tus ganancias o una sesión libre paga +6 · arriesgarte por él +8. Baja: sesión sin ganar Loyalty −1 · retarlo −2 · ignorar su aporte u olvidar su cumpleaños −4 · no cumplir un bono o entregarlo a la gerencia −6 · abandonarlo bajo fuego −8.', limit: 'Con 0 o menos, intenta traicionarte. Entre sesiones, el tope es 10.', page: 'Core p.154' },
      { name: 'Signing Bonus', what: 'Un traje Businesswear completo.', when: 'Desde rango 1.', limit: 'No lo podés revender sin levantar sospechas.', page: 'Core p.153' },
      { name: 'Corporate Housing', what: 'Casa sin pagar alquiler: un Corporate Conapt.', when: 'Desde rango 2. Mejora en rango 7 y en rango 10.', limit: 'El Lifestyle lo pagás vos.', page: 'Core p.153' },
      { name: 'Corporate Health Insurance', what: 'Trauma Team pagado por la empresa.', when: 'Silver desde rango 6; Executive desde rango 8.', page: 'Core p.153' }
    ]
  },
  Lawman: {
    ability: {
      name: 'Backup',
      what: 'Pedís refuerzos. Quiénes vienen depende de tu rango.',
      when: 'Cuando estás en peligro. Gasta una Acción.',
      how: '1d10: si sacás tu rango o menos, alguien responde.',
      limit: 'Si abusás, tu jefe te puede multar o echar.', page: 'Core pp.158-159'
    },
    items: [
      { name: 'Llamar refuerzos', what: 'Pedís ayuda por radio.', when: 'En tu turno, estando en peligro. Gasta una Acción.', how: '1d10: si sacás tu rango de Backup o menos, vienen.', limit: 'Si nadie responde, podés probar de nuevo en tu próximo turno.', page: 'Core p.158' },
      { name: 'Cuánto tardan', what: 'Tirás para saber en cuántos Rounds llegan.', when: 'Apenas alguien responde. No gasta otra Acción.', how: '1d6 = Rounds que tardan.', limit: 'Con un 6 viene el grupo del nivel siguiente. En rango 10, vienen dos grupos.', page: 'Core p.158' },
      { name: 'Los refuerzos', what: 'Pelean con su Combat Number + 1d10, tanto para atacar como para defenderse. Los maneja el GM.', when: 'Desde el Round en que llegan.', limit: 'No pueden esquivar balas.', page: 'Core pp.158-159' }
    ]
  },
  Fixer: {
    ability: {
      name: 'Operator',
      what: 'Conseguís cosas, conocés gente y regateás.',
      when: 'Fuera de combate, al comprar, vender, negociar un trabajo o buscar contactos.',
      page: 'Core pp.159-161'
    },
    items: [
      { name: 'Contacts & Clients', what: 'Gente a la que podés llamar por mercadería, favores o información.', when: 'Cuando la necesites. Hasta quién llegás depende de tu rango.', limit: 'Igual tenés que pagar.', page: 'Core p.159' },
      { name: 'Reach', what: 'Siempre encontrás dónde comprar ítems hasta cierta categoría de precio, aunque no haya en ningún lado.', when: 'Cuando buscás un ítem, de a uno. Desde rango 5, una vez por mes podés armar un Night Market con otros Fixers.', page: 'Core pp.159-161' },
      { name: 'Haggle', what: 'Regateás para sacar un trato mejor.', when: 'Al comprar, vender o negociar la paga. Un solo trato de Fixer por operación.', how: 'COOL + Trading + Operator + 1d10 contra COOL + Trading + 1d10 del otro, que suma su Operator si también es Fixer.', limit: 'Si ganás, elegís un trato de tu rango o menor.', page: 'Core p.159' },
      { name: 'Grease', what: 'Te movés bien entre distintas culturas: sabés sus códigos y sus idiomas.', when: 'Siempre. Con más rango, sumás más culturas e idiomas.', page: 'Core pp.159-161' }
    ]
  },
  Nomad: {
    ability: {
      name: 'Moto',
      what: 'Manejás mejor que nadie y tu familia te presta vehículos.',
      when: 'La suma va siempre. Con cada rango, elegís un vehículo o una mejora.',
      page: 'Core pp.161-162'
    },
    items: [
      { name: 'Vehicle Familiarity', what: 'Sumás tu rango de Moto a manejar, pilotear y reparar vehículos.', when: 'Siempre que tires Drive Land Vehicle, Pilot Air o Sea Vehicle, o las Tech de vehículos.', page: 'Core p.161' },
      { name: 'Family Motorpool', what: 'Sumás un vehículo que te presta la familia, o le ponés una mejora a uno que ya tenés.', when: 'Cada vez que subís un rango de Moto. El vehículo o la mejora tiene que ser de tu rango o menos.', limit: 'Solo podés tener uno afuera a la vez, hasta el rango 10.', page: 'Core pp.161-162' },
      { name: 'Cambiar de vehículo', what: 'Cambiás el que tenés por otro de los tuyos.', when: 'Llamás a la familia y, si están cerca, lo tenés a la mañana siguiente.', page: 'Core p.162' },
      { name: 'Si te lo destruyen', what: 'La familia lo repara por completo.', when: 'Tarda una semana y cuesta 500eb.', limit: 'Las reparaciones de todos los días corren por tu cuenta.', page: 'Core p.162' }
    ]
  }
};

/** Roles con una tabla por rango que conviene ver: qué tenés hoy. En los demás, alcanza con las habilidades. */
export const ROLES_WITH_RANK_TABLE: RoleRankRoleName[] = ['Rockerboy', 'Media', 'Exec', 'Lawman', 'Fixer', 'Nomad'];
