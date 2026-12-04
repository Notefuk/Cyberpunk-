# Imágenes de ciberware y armas, y lo que falta

[Claude Code · 2026-12-04]

**Estado:** prueba solo en local. Las imágenes son de CD Projekt (Cyberpunk 2077) y de R. Talsorian (los libros). Viven en `D:\Documentos\CP RED TEST ANTIGRAVITY\`, se ven solo con el servidor local y nunca entran en el repo ni en un build. Publicarlas es una decisión aparte de Giuliano.

| | Total | Dibujo propio | Parecida | Sin imagen |
|---|---|---|---|---|
| Ciberware | 213 | 185 entre propias y parecidas | | 28 |
| Armas | 245 | 87 | 134 | 24 |

Lo que no tiene imagen sigue con el ícono dibujado de siempre.

## Ciberware sin imagen (28)
- **Bioexotics y FantaForms (12):** Demonique, LupaForm, Serpentize Yourself, AquaForm, BigKatt, Bughouse, NeuHuman, Draconic, Dwarvish, Merish, Ogrish, Orcish.
- **Cyberaudio (7):** Audio Recorder, Bug Detector, Homing Tracer, Level Damper, Radar Detector, Voice Stress Analyzer, Dynalar Voice Stress Analyzer.
- **Coberturas (3):** Plastic Covering, Realskinn Covering, Sponsored Covering.
- **Sueltas (6):** Combat Tail, Dartgun (Cybereye), Hardened Cybereye Casing, Contraceptive Implant, Subdermal Pocket, Web Foot.

Se buscó en las 5 páginas de la wiki que bajó Giuliano y en las ilustraciones de todos los PDFs.

## Armas

### Dibujo propio (87)
- **Black Chrome (52 de 52):** pp.86-123. La Solo Wolf and Bot Mono-Katana usa el dibujo de la Kendachi Mono-Katana, porque es una réplica.
- **12 Days of Gunmas (12 de 12):** planos azules, pp.3-6 del PDF.
- **Edgerunners Mission Kit (16 de 16):** íconos de 2077.
- **Otros (7):** las 3 de REDmas (p.6 del PDF), Danger Gal (2), Stickball Stick y Malorian Arms 3516 (ícono de 2077).

### Parecida (134)
El libro no las dibuja. Usan un arma del mismo tipo y, si se pudo, de la misma marca. Al pasar el mouse dice "Imagen aproximada".
- **Core (56):** los tipos genéricos, las marcas y los exóticos.
- **Interface RED 5 (65):** el volumen no trae dibujos de sus armas.
- **Woodchipper's Garage (7)** y **Black Chrome+ (6).**

Varias comparten imagen: 13 lanzacohetes usan el GunMart Engage y 10 entradas de ballesta usan la Eagletech Survivalist.

### Sin imagen (24)
- **Lanzagranadas (11).** Ni los libros ni la página de armas de 2077 tienen uno:
  - Core: Grenade Launcher, Militech "Cowboy" U-56, Towa Type-G, Militech "Mini-Grenade", Tsunami Arms Type-18.
  - Interface RED 5: Highland Defense Stickybomb Launcher, Tsunami Arms Type-18-S, GunMart Porta-Morta, Militech Mini-Grenade, Towa Type-G*2.
  - Woodchipper's Garage: Pursuit Security TearJerker.
- **Arcos (9).** Solo hay dibujo de ballesta:
  - Core: GunMart "Sherwood", Eagletech "Tomcat", Eagletech "Bearcat".
  - Interface RED 5: Arasaka Origami, Eagletech Bearcat, Eagletech Tigercat, Eagletech Tomcat, GunMart Hawk's Eye, GunMart Sherwood.
- **Raras (4), de Woodchipper's Garage:** Militech Aegis, Militech Archimedes, Nomad Air Cannon, SlamDance Ballistic Harpoon.

## Cómo agregar una
1. Guardar el PNG en la carpeta de D: `cyberware-icons-2077\` o `weapon-images\` (letras, números y guiones; `RED-` adelante si sale de un libro).
2. Sumar la línea `id: archivo` en `frontend/src/features/cyberware/CyberwareIcon.tsx` o en `frontend/src/features/combat/WeaponImage.tsx`.
3. Un implante no va con una imagen de comida (pedido de Giuliano).
