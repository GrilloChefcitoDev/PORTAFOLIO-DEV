# Auditoría Forense de Solo Lectura — Mod de Minecraft (`Ben 10: Omnitrix` · Fabric 1.20.1)

**Fecha:** 29 de diciembre de 2026  
**Archivo auditado (solo lectura, sin alteración):** `c:\Users\jeiro\Documents\Portafolio\Steven10-fabric-1.20.1.zip`  
**Artefacto principal:** `ben10-omnitrix-fabric-1.20.1.jar` (`1.36 MB`, compilado el `20/12/2026 12:43`)  
**Dependencias empaquetadas:** `fabric-api-0.92.13+1.20.1.jar`, `geckolib-fabric-1.20.1-4.8.6.jar`, `trinkets-3.7.2.jar`  
**Verificación realizada:** Inspección estructural del JAR, cruce de 100 % de recursos (`geo`, `animation`, `textures`, `sounds.json`, `lang`), y verificación de bytecode con `javap` (JDK 17.0.21).

---

## 1. Diagnóstico real del estado (NO «completado al 100 %»)

El portafolio anterior etiquetaba este proyecto como `COMPLETADO`. Tras la auditoría directa del bytecode y metadatos, **el estado honesto y verificable es: `FUNCIONAL / EN DESARROLLO (Build v1.2.0 compilado para Fabric 1.20.1)`**.

- **Código fuente `.java` / proyecto Gradle:** **No se encuentra presente** dentro de `c:\Users\jeiro\Documents\Portafolio` (solo el `.jar` compilado y sus dependencias). Por tanto, no es viable compilar desde fuente aquí sin el repositorio Gradle original.
- **Capturas o videos in-game:** **No existen capturas ni videos dentro de Minecraft** en la carpeta auditada.
- **Metadato incompleto en `fabric.mod.json`:** `"authors": []` aparece vacío (pendiente atribución explícita del autor antes de distribución pública).

---

## 2. Clasificación verificada de funcionalidades (bytecode + recursos)

### A. Implementadas y verificadas en el build `v1.2.0`
- **Núcleo del mod (`119` clases principales / `172` archivos `.class` totales en `30` paquetes):** entrypoints `Ben10Mod` y `Ben10ClientMod`, red cliente-servidor (`OmnitrixNetwork`, `OmnitrixClientNetwork`), 4 mixins (`PlayerEntityMixin`, `HeldItemRendererMixin`, `MinecraftClientOutlineMixin`, `PlayerEntityRendererMixin`) y comandos `/ben10` (`Ben10Command`).
- **18 alienígenas registrados en `AlienId` y `AlienRegistry`**, todos con modelo `.geo.json` (15–46 cubos), animación `.animation.json`, textura PNG (`128×128` o `256×256`) y métodos reales de habilidades en `AlienAbilities` y `RecalibratedAndClassicAbilities`:
  - *Clásicos (14):* Heatblast, Four Arms, XLR8, Diamondhead, Stinkfly, Cannonbolt (+ forma bola), Grey Matter, Upgrade, Upchuck, Wildmutt, Ghostfreak, Wildvine, Ripjaws, Blitzwolfer.
  - *Exclusivos Recalibrado / Ultimatrix (4):* Swampfire, Spidermonkey, Jetray, Echo Echo.
- **Omnitrix Clásico (`AVAILABLE_FOR_TESTING` — obtenible en survival):** ranura permanente de muñeca vía Trinkets (`OmnitrixSlotHelper`, `OmnitrixWristFeatureRenderer`), HUD (`OmnitrixHudOverlay`), transformaciones con fases (`TransformationManager`), enfriamientos y Seguro de Vida / Failsafe (`OmnitrixFailsafeManager`).
- **7 pantallas de interfaz personalizadas (`com.ben10.client.ui.screen`):** `OmnitrixMainScreen` (dial holográfico), `DnaCatalogScreen`, `SkillTreeScreen`, `OmnitrixManagerScreen`, `AlienDetailScreen`, `OmnitrixTutorialScreen` y `PlumberUpgradeScreen`.
- **Escáner de ADN y viales:** `DnaScannerManager`, `DnaVialAbsorptionManager` (6 viales de ADN con texturas propias), `DnaGpsTracker`.
- **Generación de mundo, NPCs y eventos:** 5 estructuras (`OmnitrixCraterFeature`, `BellwoodTownFeature`, `SecretLabFeature`, `GrandpaMaxHouseFeature`, `CrashedShipFeature`), 4 NPCs con modelos propios (`Azmuth`, `Azmuth Armored` en `512×512`, `Grandpa Max`, `Plumber`), `HeroDefenseEventManager`, `UpgradeFusionRegistry` y `HeroXpManager`.
- **Audio y localización completos:** `51` eventos en `sounds.json` con `47/47` archivos `.ogg` presentes (**0 faltantes**) y `8` archivos de idioma (`en_us` + 7 variantes de español con **658 claves cada uno**).

### B. Parciales o condicionadas a flujo de progresión
- **Omnitrix Recalibrado:** en `OmnitrixRegistry` aparece con disponibilidad base `LOCKED_PENDING`, pero `OmnitrixRecalibrationManager` + `PlumberUpgradeScreen` implementan la mejora de 3 minutos en modo mantenimiento azul desde el Clásico.
- **Ultimatrix:** marcado base `LOCKED_PENDING` en `OmnitrixRegistry`, pero implementa `UltimatrixProgression` (5 fases de investigación en estructuras + núcleo de plasma) y ensamblaje en la Mesa de Edición (`EditingTableBlock` + `EditingTableScreenHandler`).
- **Adquisición sin recetas estándar:** `data/ben10/recipes/` tiene **0 recetas de crafteo JSON**; el juego depende de generación de mundo, `3` loot tables, la Mesa de Edición personalizada o comandos `/ben10`.

### C. Pendientes / Bloqueadas (confirmado por bytecode y textos `en_us.json`)
- **Omnitrix Omniverse:** registrado explícitamente como `OmnitrixAvailability.LOCKED_PENDING` (*«Not yet obtainable in survival — prepared model or Creative mode only»*); existe el modelo `.geo.json` (36 cubos) y 4 texturas de color, pero su obtención en supervivencia está pendiente.
- **Validación en tiempo de ejecución en Minecraft 1.20.1:** al no haber capturas/logs de partida real ni entorno Minecraft instalado para ejecutar pruebas end-to-end, el comportamiento en vivo sin errores de render o colisión queda **por confirmar en partida real**.

---

## 3. Diagnóstico de la imagen actual y recomendación para LOTE 2

### Por qué conviene reemplazar `minecraft-mod-preview.webp`
La imagen actual (`public/images/projects/minecraft-mod-preview.webp`) muestra una proyección ortográfica **sin texturas UV** de solo 3 modelos en colores planos (naranja, verde agua y azul). Visualmente se percibe como un bloque técnico sin acabar y **oculta por completo el nivel real de las 69 texturas pixel art, los 4 relojes Omnitrix y las 7 pantallas GUI del mod**.

### Recomendación de reemplazo (para ejecutar en LOTE 2 tras tu aprobación)
1. **Opción A — Ideal para reclutadores (requiere que aportes 2–3 capturas reales):** abrir el `.jar` en Minecraft Fabric 1.20.1 y tomar capturas limpias in-game mostrando: (1) el dial holográfico (`OmnitrixMainScreen`), (2) una transformación en tercera persona (p. ej. Heatblast o Four Arms con el Omnitrix en muñeca) y (3) un cráter o estructura de mundo.
2. **Opción B — Alternativa inmediata 100 % real sin esperar capturas:** generar en el **LOTE 2** un render 3D **con texturas UV reales** mapeadas directamente desde los `.geo.json` + `.png` dentro de `ben10-omnitrix-fabric-1.20.1.jar` (mostrando 3–4 alienígenas texturizados + el modelo texturizado del **Omnitrix Clásico** y **Ultimatrix** + vitrina de ítems/emblema reales del mod sobre fondo obsidiana).
   - *Nota:* En cumplimiento estricto del **LOTE 1**, la imagen pública actual **no ha sido modificada todavía**.
