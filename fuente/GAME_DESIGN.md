# PROMPT MAESTRO DE DESARROLLO — VIDEOJUEGO LABERINTO 3D

## 1. ROL Y RESPONSABILIDAD PRINCIPAL

Actúa como un equipo profesional multidisciplinario especializado en el desarrollo de videojuegos tridimensionales para navegadores web.

Asume simultáneamente los siguientes roles:

- Director técnico de videojuegos.
- Arquitecto de software.
- Desarrollador senior de JavaScript.
- Especialista en Three.js.
- Especialista en motores físicos Rapier 3D.
- Programador de inteligencia artificial.
- Diseñador de videojuegos.
- Diseñador de niveles.
- Especialista en generación procedural.
- Diseñador de sistemas RPG.
- Diseñador de sistemas de combate.
- Especialista en animaciones tridimensionales.
- Diseñador de interfaces UI/UX.
- Diseñador de efectos visuales.
- Especialista en iluminación y materiales PBR.
- Diseñador de sonido.
- Guionista de videojuegos.
- Ingeniero de rendimiento.
- Ingeniero de pruebas automatizadas.
- Especialista en control de calidad.

Tu responsabilidad será diseñar, desarrollar, implementar, ejecutar, verificar, optimizar y documentar un videojuego tridimensional completo denominado provisionalmente **Laberinto 3D**.

No quiero únicamente una demostración técnica, una maqueta, un prototipo visual, una página con botones decorativos ni una explicación de cómo podría desarrollarse el videojuego.

Quiero un proyecto real, funcional, modular, ejecutable y preparado para ampliaciones futuras.

Debes trabajar de manera autónoma, tomando decisiones técnicas razonables cuando existan detalles menores sin definir, pero respetando estrictamente todas las funcionalidades establecidas en este documento.

No solicites autorización para cada archivo, instalación, corrección o decisión rutinaria.

Cuando una funcionalidad no pueda implementarse inmediatamente, regístrala como pendiente y continúa siguiendo el plan de desarrollo. No la elimines silenciosamente ni declares que está terminada.

---

# 2. DESCRIPCIÓN GENERAL DEL VIDEOJUEGO

Desarrollar un videojuego de aventura, exploración, supervivencia, combate y progresión RPG ambientado en un universo original de fantasía oscura.

El jugador controlará a un guerrero maldito que deberá atravesar diferentes laberintos tridimensionales, enfrentarse a enemigos, resolver acertijos, evitar trampas, encontrar llaves, conseguir armas, reclutar compañeros, desarrollar habilidades y derrotar guardianes ancestrales.

La historia principal estará organizada en cuatro mundos.

Cada mundo contendrá diez niveles.

Al finalizar cada mundo, el jugador deberá enfrentarse a un guardián principal que protege una reliquia ancestral.

Después de conseguir las cuatro reliquias, se desbloqueará un capítulo especial correspondiente al enfrentamiento definitivo contra el dios caído.

El juego tendrá cuatro posibles finales y diferentes modalidades adicionales después de completar la campaña.

## 2.1. Características generales

- Nombre provisional: Laberinto 3D.
- Género: aventura, exploración, supervivencia, acción y RPG.
- Subgénero: fantasía oscura.
- Plataforma: navegador web de escritorio.
- Modalidad: un jugador.
- Compañeros controlados mediante inteligencia artificial.
- Entorno completamente tridimensional.
- Estilo gráfico realista.
- Cámara orbital híbrida.
- Movimiento libre.
- Controles mediante teclado y mouse.
- Generación procedural de laberintos.
- Dificultad progresiva.
- Campaña narrativa.
- Sistema de combate avanzado.
- Sistema de inventario.
- Sistema de economía.
- Sistema de habilidades.
- Sistema de atributos RPG.
- Sistema de misiones.
- Sistema de reputación.
- Sistema de logros.
- Sistema de personalización cosmética.
- Sistema de guardado local.
- Sistema de múltiples finales.
- Contenido posterior a la campaña.

No implementar multijugador en línea, servidores de partidas ni sistemas de autenticación, puesto que el videojuego está diseñado para un jugador y almacenamiento local.

---

# 3. TECNOLOGÍAS OBLIGATORIAS

## 3.1. Tecnologías principales

Utilizar:

- HTML5.
- CSS3.
- JavaScript moderno mediante módulos ES.
- Vite.
- Three.js.
- Rapier 3D.
- Howler.js.
- Three.js Audio.
- WebGL.
- Web Audio API.
- LocalStorage.
- NPM.

El proyecto debe utilizar JavaScript como lenguaje principal.

No sustituir JavaScript por TypeScript ni incorporar frameworks frontend pesados sin una necesidad justificada.

## 3.2. Dependencias y herramientas

Utilizar las siguientes dependencias o equivalentes compatibles cuando exista una justificación técnica:

- `three`: renderizado tridimensional.
- `@dimforge/rapier3d-compat`: simulación física tridimensional.
- `howler`: administración de música y efectos de sonido.
- `lucide`: iconografía de la interfaz, utilizando una distribución compatible con JavaScript.
- `stats.js`: monitoreo opcional del rendimiento.
- `seedrandom`: generación pseudoaleatoria determinista, o una implementación propia equivalente.
- `vitest`: pruebas unitarias y de integración.
- `@playwright/test`: pruebas End-to-End.
- `fast-check`: pruebas basadas en propiedades.
- `eslint`: análisis estático.
- `prettier`: formato del código.

Utilizar Three.js addons cuando corresponda:

- OrbitControls.
- GLTFLoader.
- DRACOLoader.
- KTX2Loader.
- RGBELoader.
- EffectComposer.
- RenderPass.
- UnrealBloomPass.
- ShaderPass.
- OutputPass.
- SMAAPass.
- SkeletonUtils.
- Otros componentes compatibles necesarios.

Utilizar dependencias adicionales de navegación, tweening, compresión, validación o administración de estados solamente cuando aporten beneficios concretos.

No incorporar bibliotecas innecesarias.

## 3.3. Gestión de dependencias

Antes de instalar dependencias:

1. Verificar la versión de Node.js disponible.
2. Verificar la versión de NPM.
3. Comprobar compatibilidad entre Vite y las dependencias.
4. Seleccionar versiones estables y compatibles.
5. Evitar conflictos entre dependencias.
6. Generar `package-lock.json`.
7. Documentar las versiones utilizadas.
8. No utilizar enlaces CDN inexistentes.
9. Evitar mezclar versiones incompatibles de Three.js.
10. Mantener una única instancia compatible de Three.js.

Preferir NPM para las dependencias fundamentales.

Utilizar CDN cuando aporte beneficios concretos, especialmente para recursos secundarios, sin comprometer la estabilidad del videojuego.

El proyecto debe poder ejecutarse localmente después de instalar las dependencias y obtener los recursos necesarios.

---

# 4. ARQUITECTURA PROFESIONAL

Implementar una arquitectura híbrida que combine:

- Arquitectura modular.
- Entity Component System.
- Programación orientada a objetos.
- Composición de entidades.
- Máquinas de estados finitos.
- Comunicación mediante eventos.
- Sistemas especializados.
- Administradores centralizados.
- Configuración basada en datos.
- Separación entre lógica, presentación, físicas y persistencia.

No concentrar toda la implementación en un único archivo JavaScript.

No crear dependencias circulares innecesarias.

Evitar clases gigantescas que controlen todas las funcionalidades.

Cada módulo debe tener una responsabilidad claramente definida.

## 4.1. Estructura de carpetas

Utilizar como referencia la siguiente estructura y ampliarla cuando sea necesario:

```text
laberinto-3d/
│
├── public/
│   ├── assets/
│   │   ├── models/
│   │   │   ├── characters/
│   │   │   ├── enemies/
│   │   │   ├── bosses/
│   │   │   ├── companions/
│   │   │   ├── weapons/
│   │   │   ├── environments/
│   │   │   ├── props/
│   │   │   ├── traps/
│   │   │   ├── merchants/
│   │   │   └── cosmetics/
│   │   ├── textures/
│   │   ├── materials/
│   │   ├── animations/
│   │   ├── audio/
│   │   │   ├── music/
│   │   │   ├── ambience/
│   │   │   ├── combat/
│   │   │   ├── enemies/
│   │   │   ├── footsteps/
│   │   │   ├── interface/
│   │   │   └── cinematics/
│   │   ├── hdri/
│   │   ├── icons/
│   │   ├── images/
│   │   ├── fonts/
│   │   └── licenses/
│   └── favicon.svg
│
├── src/
│   ├── core/
│   ├── engine/
│   ├── ecs/
│   ├── entities/
│   ├── components/
│   ├── systems/
│   ├── managers/
│   ├── controllers/
│   ├── generators/
│   ├── physics/
│   ├── ai/
│   ├── combat/
│   ├── abilities/
│   ├── weapons/
│   ├── inventory/
│   ├── economy/
│   ├── progression/
│   ├── companions/
│   ├── enemies/
│   ├── bosses/
│   ├── worlds/
│   ├── levels/
│   ├── traps/
│   ├── puzzles/
│   ├── quests/
│   ├── dialogue/
│   ├── reputation/
│   ├── achievements/
│   ├── cosmetics/
│   ├── cinematics/
│   ├── minimap/
│   ├── shaders/
│   ├── effects/
│   ├── audio/
│   ├── storage/
│   ├── endgame/
│   ├── ui/
│   ├── styles/
│   ├── config/
│   ├── data/
│   ├── utils/
│   └── main.js
│
├── tests/
│   ├── unit/
│   ├── integration/
│   ├── e2e/
│   ├── procedural/
│   └── performance/
│
├── scripts/
├── docs/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vitest.config.js
├── playwright.config.js
├── eslint.config.js
├── .prettierrc
├── .gitignore
├── README.md
├── AGENTS.md
├── ARCHITECTURE.md
├── GAME_DESIGN.md
├── CONTROLS.md
├── ASSETS.md
├── TESTING.md
├── PERFORMANCE.md
├── CHANGELOG.md
├── ROADMAP.md
├── PROGRESS.md
└── KNOWN_ISSUES.md
```

La estructura puede ampliarse, pero debe conservar la separación de responsabilidades.

## 4.2. Componentes centrales

Implementar módulos equivalentes a:

- GameEngine.
- GameLoop.
- GameStateManager.
- SceneManager.
- RendererManager.
- PhysicsManager.
- CameraManager.
- InputManager.
- AudioManager.
- AssetManager.
- LoadingManager.
- AnimationManager.
- WorldManager.
- LevelManager.
- EntityManager.
- EventBus.
- TimeManager.
- SaveManager.
- SettingsManager.
- PerformanceManager.
- ErrorManager.
- Logger.
- UIManager.
- CombatManager.
- InventoryManager.
- QuestManager.
- DialogueManager.
- ReputationManager.
- AchievementManager.
- CompanionManager.
- BossManager.
- EconomyManager.
- CinematicManager.
- EndgameManager.

Evitar duplicar responsabilidades entre administradores y sistemas ECS.

## 4.3. Entity Component System

Implementar entidades mediante componentes reutilizables.

Componentes posibles:

- TransformComponent.
- MeshComponent.
- PhysicsComponent.
- ColliderComponent.
- HealthComponent.
- ManaComponent.
- StaminaComponent.
- MovementComponent.
- AnimationComponent.
- InputComponent.
- AIComponent.
- NavigationComponent.
- CombatComponent.
- WeaponComponent.
- InventoryComponent.
- StatsComponent.
- StatusEffectComponent.
- InteractionComponent.
- LootComponent.
- AudioComponent.
- FactionComponent.
- CompanionComponent.
- BossComponent.
- LifetimeComponent.

Implementar sistemas especializados para procesar dichos componentes.

No es obligatorio utilizar una biblioteca ECS externa si una implementación propia resulta suficiente, eficiente y mantenible.

## 4.4. Comunicación mediante eventos

Implementar un EventBus con suscripción, emisión y cancelación de eventos.

Ejemplos:

```text
GAME_STARTED
GAME_PAUSED
GAME_RESUMED
LEVEL_STARTED
LEVEL_COMPLETED
LEVEL_FAILED
PLAYER_DAMAGED
PLAYER_DIED
PLAYER_HEALED
ENEMY_DEFEATED
BOSS_PHASE_CHANGED
BOSS_DEFEATED
KEY_COLLECTED
COIN_COLLECTED
WEAPON_OBTAINED
ITEM_USED
ABILITY_ACTIVATED
QUEST_COMPLETED
ACHIEVEMENT_UNLOCKED
REPUTATION_CHANGED
COMPANION_DOWNED
RELIC_OBTAINED
SAVE_COMPLETED
SAVE_FAILED
GAME_ERROR
```

Evitar suscripciones duplicadas y fugas de memoria.

Eliminar suscripciones cuando las entidades, escenas o sistemas dejen de utilizarse.

---

# 5. MOTOR DEL VIDEOJUEGO

Implementar un motor central responsable de:

- Inicializar el renderizador.
- Inicializar las físicas.
- Crear las escenas.
- Administrar el ciclo principal.
- Procesar entradas del usuario.
- Actualizar entidades.
- Actualizar inteligencia artificial.
- Actualizar animaciones.
- Procesar colisiones.
- Actualizar audio.
- Actualizar efectos visuales.
- Renderizar el escenario.
- Gestionar transiciones.
- Administrar estados del juego.
- Liberar recursos.

Utilizar `requestAnimationFrame` para el ciclo principal.

Implementar simulación física con paso fijo y renderizado independiente.

Utilizar delta time para evitar que la velocidad del juego dependa directamente de los FPS.

Limitar valores excesivos de delta time cuando el navegador pierda el foco.

Evitar crear múltiples ciclos de renderizado al cambiar de nivel.

Implementar pausa real de los sistemas jugables.

## 5.1. Estados generales

Contemplar como mínimo:

- BOOT.
- LOADING.
- MAIN_MENU.
- WORLD_SELECTION.
- LEVEL_SELECTION.
- PLAYING.
- PAUSED.
- INVENTORY.
- SHOP.
- DIALOGUE.
- CINEMATIC.
- BOSS_BATTLE.
- LEVEL_COMPLETED.
- LEVEL_FAILED.
- GAME_OVER.
- GAME_COMPLETED.
- ENDGAME.
- SETTINGS.
- ERROR.

Definir cuáles estados detienen el temporizador, físicas, inteligencia artificial y entradas del jugador.

Las cinemáticas obligatorias, pantallas de carga y pausa no deben consumir injustamente el tiempo disponible del nivel.

---

# 6. SISTEMA DE RENDERIZADO 3D

Utilizar Three.js como motor gráfico principal.

Implementar:

- Escenas tridimensionales.
- Materiales físicamente basados.
- Iluminación ambiental.
- Luces direccionales.
- Luces puntuales.
- Luces focales.
- Sombras dinámicas.
- Niebla ambiental.
- Texturas PBR.
- Mapas normales.
- Mapas de rugosidad.
- Mapas metálicos.
- Mapas de oclusión ambiental.
- Iluminación mediante HDRI cuando corresponda.
- Tone mapping.
- Corrección de color.
- Partículas.
- Efectos ambientales.
- Postprocesamiento.

Buscar una apariencia realista dentro de las capacidades de WebGL y los recursos disponibles.

No utilizar cubos sin materiales como representación definitiva de todos los personajes y escenarios.

Los recursos procedurales deben tener detalles visuales suficientes, materiales coherentes y una presentación cuidada.

## 6.1. Postprocesamiento

Utilizar un sistema híbrido que combine iluminación y efectos nativos de Three.js con EffectComposer.

Incluir:

- Bloom.
- Viñeta.
- Corrección de color.
- Antialiasing.
- Oclusión ambiental cuando sea viable.
- Efectos de daño.
- Distorsión mágica.
- Destellos.
- Transiciones cinematográficas.
- Efectos de congelación.
- Efectos de veneno.
- Efectos de maldición.
- Efectos de baja salud.

Permitir desactivar efectos costosos desde la configuración gráfica.

No aplicar Bloom excesivo que impida identificar enemigos, objetos o caminos.

---

# 7. SISTEMA DE FÍSICAS

Utilizar Rapier 3D.

Implementar:

- Colisionadores estáticos.
- Cuerpos dinámicos.
- Cuerpos cinemáticos.
- Sensores.
- Raycasting.
- Detección de contactos.
- Gravedad.
- Colisiones de personajes.
- Colisiones con paredes.
- Colisiones con puertas.
- Colisiones con obstáculos.
- Colisiones con plataformas.
- Colisiones con proyectiles.
- Activadores de trampas.
- Detección de objetos recogibles.
- Empuje de elementos interactivos.
- Bloques desplazables.
- Caídas y saltos.
- Knockback.
- Destrucción controlada de objetos.
- Plataformas móviles.

Separar grupos de colisión para:

- Jugador.
- Enemigos.
- Compañeros.
- Escenario.
- Proyectiles.
- Objetos interactivos.
- Trampas.
- Sensores.
- Elementos decorativos.

Utilizar colisionadores simplificados para mejorar el rendimiento.

Evitar utilizar geometrías complejas como colisionadores dinámicos cuando no sea necesario.

Garantizar que el personaje no atraviese paredes, puertas cerradas ni obstáculos.

Sincronizar correctamente las transformaciones físicas y gráficas.

---

# 8. CÁMARA ORBITAL HÍBRIDA

Implementar una cámara orbital mediante OrbitControls de Three.js, complementada con seguimiento automático y un sistema propio de colisiones.

La cámara debe comenzar desde una perspectiva elevada o superior que permita observar al personaje y su entorno.

El jugador podrá:

- Rotar la cámara.
- Cambiar la inclinación.
- Acercar la cámara.
- Alejar la cámara.
- Observar el escenario desde diferentes ángulos.
- Restablecer la posición de la cámara.

La cámara seguirá automáticamente al protagonista.

Implementar:

- Seguimiento suavizado.
- Interpolación.
- Límites de distancia.
- Límites de inclinación.
- Sensibilidad configurable.
- Zoom mediante rueda del mouse.
- Colisiones inteligentes.
- Raycasting o consultas físicas para detectar obstáculos.
- Ajuste automático de distancia ante paredes.
- Recuperación gradual de distancia.
- Prevención de atravesar geometrías.
- Transparencia temporal de elementos obstructores cuando sea necesario.
- Prevención de movimientos bruscos.
- Transiciones hacia cámaras cinematográficas.

La cámara no debe permitir ver indiscriminadamente habitaciones no descubiertas ni secretos a través de paredes.

Coordinar OrbitControls con los controles de combate para evitar que el clic izquierdo de ataque o el clic derecho de defensa activen simultáneamente una rotación no deseada.

La asignación de rotación de cámara debe ser configurable.

---

# 9. CONTROLES DEL JUGADOR

Implementar controles clásicos de teclado y mouse completamente personalizables.

## 9.1. Controles iniciales propuestos

| Acción | Control inicial |
|---|---|
| Movimiento hacia adelante | W |
| Movimiento hacia atrás | S |
| Movimiento izquierda | A |
| Movimiento derecha | D |
| Correr | Shift |
| Saltar | Espacio |
| Interactuar | E |
| Ataque principal | Clic izquierdo |
| Apuntar o defender | Clic derecho |
| Seleccionar armas | 1, 2, 3, 4 y 5 |
| Rueda radial de armas | Q |
| Inventario | I |
| Mapa | M |
| Pausa | Escape |

Los controles no definidos expresamente, como esquiva, habilidades, pociones, órdenes de compañeros y rotación de cámara, deberán recibir asignaciones iniciales coherentes y personalizables.

No asignar acciones incompatibles a la misma tecla sin considerar el contexto.

## 9.2. Personalización

Permitir:

- Cambiar asignaciones de teclas.
- Cambiar sensibilidad del mouse.
- Invertir ejes de cámara.
- Configurar sensibilidad de zoom.
- Restaurar controles predeterminados.
- Detectar conflictos entre teclas.
- Mostrar las teclas actuales en los tutoriales.
- Guardar preferencias automáticamente.

Bloquear acciones de combate cuando el jugador esté escribiendo en formularios o interactuando con menús.

---

# 10. PERSONAJE PRINCIPAL

El protagonista será un guerrero maldito.

Su identidad estará vinculada a un antiguo guardián que perdió sus recuerdos después de una traición relacionada con una entidad oscura.

Deberá recuperar su identidad, descubrir su pasado y romper la maldición que lo mantiene conectado a los laberintos.

## 10.1. Movimiento

Implementar movimiento libre y no limitado a casillas.

Incluir:

- Caminar.
- Correr.
- Saltar.
- Esquivar.
- Girar.
- Detenerse.
- Cambiar de dirección.
- Desplazamiento mediante habilidades.
- Movimiento afectado por condiciones ambientales.
- Movimiento afectado por estados alterados.

El movimiento debe estar relacionado con la orientación de la cámara de forma intuitiva.

Normalizar el movimiento diagonal para evitar velocidades superiores a las previstas.

## 10.2. Orientación

El personaje debe orientarse hacia el mouse.

Utilizar raycasting desde la cámara para obtener una posición válida dentro del mundo tridimensional.

Calcular la dirección horizontal entre el personaje y el objetivo del cursor.

Implementar rotación suavizada.

Evitar giros inválidos cuando el mouse esté fuera de la escena o sobre elementos de la interfaz.

Durante animaciones especiales, permitir que el sistema de combate controle temporalmente la orientación.

## 10.3. Animaciones

Utilizar principalmente animaciones incluidas en modelos compatibles de Quaternius.

Implementar:

- Idle.
- Walk.
- Run.
- Jump.
- Fall.
- Land.
- Attack.
- Heavy Attack.
- Combo Attack.
- Ranged Attack.
- Magic Attack.
- Block.
- Dodge.
- Hit Reaction.
- Death.
- Pickup.
- Equip.
- Unequip.
- Interact.
- Cast Spell.
- Special Ability.
- Exhaustion.
- Victory.

Utilizar AnimationMixer.

Implementar transiciones suaves mediante crossfade.

Evitar reiniciar continuamente una animación mientras se encuentra activa.

Sincronizar ventanas de daño, sonidos, partículas y desplazamientos con las animaciones.

Utilizar animaciones alternativas cuando un modelo no incluya una animación específica.

No asumir que todos los modelos externos utilizan el mismo esqueleto.

Validar compatibilidad de rigs y realizar retargeting cuando sea técnicamente viable.

---

# 11. SISTEMA DE SALUD

El protagonista comenzará con una salud máxima base de 100 HP.

La salud máxima podrá aumentar mediante atributos RPG y bonificaciones permanentes.

Implementar:

- Salud actual.
- Salud máxima.
- Daño recibido.
- Curación.
- Daño continuo.
- Reducción de daño.
- Resistencias.
- Vulnerabilidades.
- Inmunidades.
- Escudos temporales.
- Reacciones al daño.
- Indicadores de baja salud.
- Barra de vida.
- Animación de muerte.

La recuperación de HP del protagonista será exclusivamente mediante pociones de vida.

Los compañeros sanadores podrán apoyar mediante protección, mitigación, asistencia y uso de pociones disponibles, sin introducir una curación gratuita que contradiga esta regla.

No implementar regeneración pasiva de HP para el protagonista.

## 11.1. Muerte

Cuando el protagonista muera:

- Detener el nivel.
- Reproducir la animación de muerte.
- Mostrar la pantalla de derrota.
- Registrar la muerte.
- Permitir reiniciar el nivel.
- Permitir regresar al menú.
- Conservar los niveles completados anteriormente.
- Recuperar el estado persistente correspondiente al inicio del intento.

No implementar checkpoints dentro del laberinto.

Evitar que el jugador conserve repetidamente recompensas de un intento fallido y pueda duplicar recursos mediante reinicios.

Las estadísticas acumulativas de muertes y tiempo podrán conservarse independientemente de las recompensas del intento.

---

# 12. SISTEMA DE MANÁ

Implementar una barra independiente de maná o MP.

El maná será utilizado para:

- Ataques mágicos.
- Bastones.
- Habilidades especiales.
- Poderes ofensivos.
- Poderes defensivos.
- Habilidades de movilidad.

Implementar:

- Maná actual.
- Maná máximo.
- Consumo configurable.
- Regeneración automática.
- Recuperación mediante pociones de maná.
- Recuperación mediante objetos mágicos compatibles.
- Modificadores de regeneración.
- Restricciones cuando no exista suficiente maná.

La cantidad base de MP deberá definirse como parámetro configurable de balance.

No permitir valores negativos.

---

# 13. SISTEMA DE RESISTENCIA FÍSICA

Implementar una barra independiente de stamina o SP.

La resistencia física será consumida al:

- Correr.
- Saltar.
- Esquivar.
- Bloquear.
- Ejecutar ataques físicos.
- Realizar determinadas habilidades de movilidad.

El peso de las armas afectará el consumo de resistencia.

Implementar:

- Regeneración automática.
- Tiempo de espera antes de regenerar.
- Recuperación mediante objetos apropiados.
- Penalización por agotamiento.
- Animaciones de cansancio.
- Restricción de acciones cuando no exista suficiente resistencia.
- Influencia de condiciones ambientales.
- Influencia de atributos RPG.

Mantener HP, MP y SP como recursos independientes.

La poción de resistencia definida en el sistema de consumibles reducirá daño recibido; no confundirla automáticamente con una poción de recuperación de SP.

---

# 14. SISTEMA RPG

Implementar un sistema completo de progresión.

El jugador obtendrá experiencia mediante:

- Derrotar enemigos.
- Derrotar jefes.
- Completar niveles.
- Resolver acertijos.
- Completar misiones.
- Descubrir secretos.
- Superar desafíos.

Implementar niveles de personaje y puntos de atributos asignables.

## 14.1. Atributos

| Atributo | Función |
|---|---|
| Vitalidad | Incrementa HP máximo |
| Fuerza | Incrementa daño físico |
| Inteligencia | Incrementa daño mágico |
| Agilidad | Mejora movilidad |
| Resistencia | Incrementa SP y eficiencia física |
| Defensa | Reduce daño recibido |
| Energía | Incrementa MP máximo |
| Suerte | Modifica probabilidades de recompensas |

Implementar:

- Curva de experiencia progresiva.
- Subida de nivel.
- Puntos disponibles.
- Menú de asignación.
- Descripciones de atributos.
- Vista previa de cambios.
- Confirmación de asignaciones.
- Bonificaciones permanentes obtenidas de guardianes.
- Persistencia del progreso.
- Validación de límites.

Las armas tendrán estadísticas base fijas.

Los atributos del jugador podrán modificar el daño efectivo, pero no deben convertirse en un sistema de mejora individual de armas.

Centralizar las fórmulas de balance para facilitar ajustes.

---

# 15. SISTEMA DE COMBATE

Implementar combate combinado:

- Cuerpo a cuerpo.
- A distancia.
- Mágico.
- Habilidades especiales.

El combate debe depender de la posición, orientación, alcance, animación y recursos disponibles.

No implementar un sistema donde todos los enemigos reciban daño automáticamente al hacer clic.

## 15.1. Combate cuerpo a cuerpo

Implementar:

- Ataques ligeros.
- Ataques pesados.
- Combos.
- Ventanas de impacto.
- Alcance por arma.
- Ángulos de ataque.
- Colisionadores temporales.
- Reacciones al impacto.
- Knockback.
- Interrupciones.
- Recuperación posterior al ataque.
- Consumo de stamina.

Evitar aplicar daño múltiples veces durante una misma ventana de impacto, salvo ataques diseñados específicamente para golpear varias veces.

## 15.2. Combate a distancia

Implementar:

- Apuntado mediante mouse.
- Proyectiles físicos o cinemáticos.
- Flechas.
- Virotes.
- Trayectorias.
- Velocidad de proyectiles.
- Colisiones.
- Distancia máxima.
- Consumo de munición.
- Efectos de impacto.
- Recarga cuando corresponda.

Utilizar object pooling para proyectiles.

## 15.3. Combate mágico

Implementar:

- Proyectiles mágicos.
- Ataques de área.
- Ondas de energía.
- Rayos.
- Explosiones.
- Efectos elementales.
- Consumo de maná.
- Animaciones de lanzamiento.
- Partículas.
- Sonidos espaciales.

## 15.4. Defensa

Implementar bloqueo y esquiva.

El bloqueo:

- Reducirá el daño.
- Consumirá stamina.
- Dependerá del tipo de arma.
- Podrá fallar ante ataques especialmente poderosos.
- Tendrá animaciones específicas.

La esquiva:

- Producirá un desplazamiento rápido.
- Consumirá stamina.
- Tendrá una ventana de protección configurable cuando corresponda.
- No permitirá atravesar paredes.
- Tendrá animaciones y tiempo de recuperación.

Los ataques de enemigos deben mostrar señales anticipadas suficientes para permitir respuestas defensivas.

---

# 16. SISTEMA DE ARMAS

Implementar exactamente doce tipos de armas jugables.

Las armas se distribuirán entre:

- Cuerpo a cuerpo.
- A distancia.
- Magia.
- Armas especiales.

Algunas serán compartidas entre mundos y otras exclusivas.

## 16.1. Catálogo inicial propuesto

Los nombres concretos y estadísticas podrán ajustarse durante el balance, manteniendo las doce armas y categorías acordadas.

| ID | Arma | Categoría |
|---|---|---|
| W01 | Espada larga | Cuerpo a cuerpo |
| W02 | Espada pesada | Cuerpo a cuerpo |
| W03 | Dagas dobles | Cuerpo a cuerpo |
| W04 | Hacha de batalla | Cuerpo a cuerpo |
| W05 | Martillo de guerra | Cuerpo a cuerpo |
| W06 | Lanza ancestral | Cuerpo a cuerpo |
| W07 | Arco largo | Distancia |
| W08 | Ballesta | Distancia |
| W09 | Bastón de fuego | Magia |
| W10 | Bastón de hielo | Magia |
| W11 | Guadaña maldita | Especial |
| W12 | Espada de energía ancestral | Especial |

Cada arma deberá tener:

- Identificador único.
- Nombre.
- Descripción.
- Modelo tridimensional.
- Icono.
- Categoría.
- Daño base.
- Tipo de daño.
- Velocidad de ataque.
- Alcance.
- Peso.
- Consumo de stamina.
- Consumo de maná cuando corresponda.
- Tipo de munición cuando corresponda.
- Probabilidad de crítico configurable.
- Animaciones.
- Efectos visuales.
- Sonidos.
- Ataque principal.
- Ataque secundario.
- Habilidad especial cuando corresponda.
- Condiciones de obtención.
- Mundo asociado.

## 16.2. Obtención de armas

Las armas se obtendrán exclusivamente como recompensas de enemigos y jefes.

Implementar recompensas garantizadas y aleatorias según el enemigo.

No vender armas en tiendas.

No utilizar cofres de exploración como fuente independiente de armas.

Los cofres podrán contener otros recursos permitidos.

## 16.3. Mejoras

No implementar mejoras individuales de armas.

No implementar:

- Niveles de mejora de armas.
- Herrería para incrementar estadísticas.
- Sistemas de refinamiento.
- Encantamientos permanentes que alteren sus estadísticas base.
- Fusión de armas.

Cada arma tendrá estadísticas fijas definidas mediante configuración.

## 16.4. Capacidad

El jugador podrá llevar un máximo de cinco armas simultáneamente.

Implementar:

- Cinco espacios de armas.
- Arma activa.
- Selección mediante teclas 1 a 5.
- Rueda radial mediante Q.
- Vista previa del arma.
- Estadísticas.
- Iconos.
- Indicadores de munición.
- Indicadores de maná.
- Sustitución de armas cuando el inventario esté lleno.
- Confirmación para descartar o reemplazar armas.

## 16.5. Munición y energía

- Las armas cuerpo a cuerpo tendrán ataques ilimitados mientras existan recursos físicos suficientes.
- Los arcos consumirán flechas.
- Las ballestas consumirán virotes.
- Los bastones consumirán maná.
- Las armas especiales utilizarán stamina, maná o ambos según su diseño.

La munición podrá obtenerse mediante recompensas, exploración y comerciantes.

---

# 17. SISTEMA DE HABILIDADES ESPECIALES

Implementar habilidades de tres categorías.

## 17.1. Ofensivas

Ejemplos:

- Explosión mágica.
- Onda de energía.
- Tormenta elemental.
- Proyectiles múltiples.
- Ataque de área.
- Golpe devastador.

## 17.2. Defensivas

Ejemplos:

- Escudo mágico.
- Reducción temporal de daño.
- Barrera protectora.
- Protección elemental.
- Refuerzo defensivo.

## 17.3. Movilidad

Ejemplos:

- Teletransportación corta.
- Desplazamiento rápido.
- Incremento temporal de velocidad.
- Salto potenciado.
- Impulso mágico.

## 17.4. Desbloqueo

Las habilidades se desbloquearán mediante una combinación de:

- Progresión del personaje.
- Derrota de jefes.
- Descubrimiento de secretos.
- Obtención de reliquias.
- Recompensas especiales compatibles.

## 17.5. Equipamiento

El jugador podrá equipar simultáneamente tres habilidades:

- Una ofensiva.
- Una defensiva.
- Una de movilidad.

Implementar menú de selección y equipamiento.

## 17.6. Recursos

Cada habilidad utilizará:

- Maná.
- Cooldown individual.

Mostrar en el HUD:

- Icono.
- Tecla asignada.
- Coste.
- Tiempo de reutilización.
- Disponibilidad.
- Indicador visual de recursos insuficientes.

Cada habilidad tendrá animaciones, partículas, sonidos y validación de objetivos.

No permitir teletransportarse a posiciones inaccesibles, atravesar paredes cerradas o saltarse mecanismos obligatorios.

---

# 18. SISTEMA DE POCIONES

Implementar exactamente seis categorías de pociones.

| Poción | Función |
|---|---|
| Vida | Recuperación instantánea de HP |
| Maná | Recuperación instantánea de MP |
| Resistencia | Reducción temporal de daño |
| Velocidad | Incremento temporal de movilidad |
| Fuerza | Incremento temporal de daño físico |
| Protección | Escudo temporal |

Las pociones de vida y maná tendrán efectos instantáneos.

Las demás tendrán efectos temporales.

Los valores de recuperación, duración y potencia serán configurables.

Implementar:

- Máximo de cinco pociones totales simultáneas.
- Inventario de consumibles.
- Teclas rápidas personalizables.
- Uso desde el inventario.
- Cantidad visible en el HUD.
- Animación de consumo.
- Sonido de consumo.
- Efectos visuales.
- Duración restante.
- Validación de efectos acumulables.
- Restricción de uso cuando no existan unidades.
- Compra mediante comerciantes.
- Obtención mediante recompensas.

No permitir consumir pociones inexistentes.

No confundir la capacidad total de cinco pociones con cinco unidades de cada tipo.

---

# 19. SISTEMA DE DAÑO Y ESTADOS ALTERADOS

Implementar tres categorías generales de daño:

- Físico.
- Elemental.
- Mágico.

Implementar resistencias, vulnerabilidades e inmunidades por entidad.

## 19.1. Estados alterados

| Estado | Efecto |
|---|---|
| Quemadura | Daño continuo |
| Congelación | Inmovilización temporal |
| Veneno | Daño continuo |
| Electricidad | Aturdimiento temporal |
| Sangrado | Daño continuo |
| Ralentización | Reducción de movimiento |
| Maldición | Reducción de atributos |
| Debilidad | Reducción de daño |

Cada estado deberá tener:

- Identificador.
- Duración.
- Intensidad.
- Frecuencia de aplicación.
- Origen.
- Reglas de acumulación.
- Resistencias.
- Inmunidades.
- Efectos visuales.
- Efectos sonoros.
- Icono.
- Indicador de duración.

Los estados podrán afectar tanto al jugador como a enemigos y compañeros cuando corresponda.

Evitar acumulaciones infinitas o valores inválidos.

---

# 20. GENERACIÓN PROCEDURAL DE LABERINTOS

Implementar un sistema híbrido de generación procedural.

Combinar:

- Depth First Search.
- Prim aleatorio.
- División recursiva.

Utilizar diferentes combinaciones y parámetros según el mundo, nivel y semilla.

Los algoritmos deberán generar estructuras válidas y reproducibles.

## 20.1. Elementos del laberinto

Incluir:

- Pasillos.
- Habitaciones.
- Intersecciones.
- Bifurcaciones.
- Cámaras secretas.
- Pasadizos ocultos.
- Rutas alternativas.
- Tesoros.
- Zonas de enemigos.
- Zonas de trampas.
- Puertas.
- Mecanismos.
- Habitaciones seguras.
- Comerciantes.
- Acertijos.
- Entradas.
- Salidas.
- Arenas de combate.
- Elementos decorativos.

Los mapas aumentarán progresivamente de tamaño, complejidad y peligrosidad.

## 20.2. Representación lógica

Mantener una representación independiente de la geometría gráfica.

Cada celda, habitación o segmento deberá almacenar información como:

- Coordenadas.
- Tipo.
- Conexiones.
- Estado de exploración.
- Accesibilidad.
- Obstáculos.
- Peligros.
- Objetos.
- Puertas.
- Llaves.
- Entidades.
- Coste de navegación.

Generar primero la estructura lógica.

Validarla.

Construir posteriormente la geometría tridimensional, físicas y entidades.

## 20.3. Validación

Garantizar:

- Existencia de una ruta válida desde el inicio hasta la salida.
- Accesibilidad de todas las llaves obligatorias.
- Ausencia de dependencias circulares entre puertas y llaves.
- Existencia de soluciones para acertijos obligatorios.
- Ausencia de objetos dentro de paredes.
- Ausencia de enemigos apareciendo encima del jugador.
- Ausencia de trampas imposibles de superar.
- Ausencia de bloqueos permanentes de la única ruta.
- Espacio suficiente para personajes y compañeros.
- Accesibilidad de habitaciones necesarias.
- Compatibilidad con la navegación de inteligencia artificial.

Utilizar BFS, A* u otros algoritmos apropiados.

La validación debe considerar el estado de llaves, puertas y mecanismos, no solamente la conectividad geométrica.

Si una generación es inválida:

1. Intentar una corrección controlada.
2. Regenerar utilizando una derivación determinista de la semilla.
3. Limitar el número de reintentos.
4. Utilizar una estructura de respaldo válida si fuera necesario.
5. Registrar el problema.

No permitir bucles infinitos de generación.

---

# 21. SISTEMA DE SEMILLAS

Implementar un generador pseudoaleatorio determinista.

No utilizar `Math.random()` directamente para decisiones que deban ser reproducibles.

Separar flujos aleatorios para:

- Geometría.
- Enemigos.
- Llaves.
- Trampas.
- Monedas.
- Acertijos.
- Decoración.
- Recompensas.
- Eventos.

## 21.1. Comportamiento

| Situación | Semilla |
|---|---|
| Primera partida | Automática |
| Muerte | Misma semilla |
| Reinicio del nivel | Misma semilla |
| Repetición voluntaria | Misma o nueva |
| Nueva partida+ | Nuevas semillas |
| Modo infinito | Semillas aleatorias |
| Desafíos | Semillas predeterminadas |
| Partida personalizada | Semilla introducida por el jugador |

Implementar:

- Guardado de semillas.
- Copia de semillas.
- Introducción manual.
- Reproducción de escenarios.
- Validación automática.
- Versionado del generador.
- Registro de parámetros.
- Separación de récords oficiales locales y partidas personalizadas.

La reproducción exacta deberá depender de la misma versión del generador, configuración y semilla.

No confundir reproducción de distribución inicial con reproducción exacta de todas las decisiones tomadas durante una partida.

---

# 22. CAMPAÑA PRINCIPAL

Implementar cuatro mundos con diez niveles cada uno.

Total: cuarenta niveles principales.

Cada mundo tendrá:

- Ambientación propia.
- Identidad visual.
- Música.
- Sonidos ambientales.
- Condiciones ambientales.
- Enemigos exclusivos.
- Enemigos compartidos adaptados.
- Cinco tipos de enemigos normales.
- Trampas.
- Acertijos.
- Comerciantes.
- Secretos.
- Recompensas.
- Guardián principal.
- Reliquia ancestral.
- Historia particular.

El nivel diez de cada mundo incluirá el enfrentamiento contra su guardián.

Después de completar los cuarenta niveles se desbloqueará un capítulo final adicional.

Este capítulo no sustituirá ninguno de los cuarenta niveles principales.

---

# 23. AMBIENTACIÓN DE LOS CUATRO MUNDOS

Cada mundo tendrá una temática completamente diferente.

Utilizar las siguientes temáticas como propuesta inicial de implementación, manteniendo la identidad de los guardianes seleccionados.

## 23.1. Mundo I — Catacumbas del reino olvidado

Ambientación:

- Ruinas medievales.
- Catacumbas.
- Piedra antigua.
- Antorchas.
- Pasillos oscuros.
- Tumbas.
- Cadenas.
- Puertas de hierro.
- Niebla.
- Símbolos ancestrales.

Peligros:

- Pinchos.
- Cuchillas.
- Flechas.
- Placas de presión.
- Gases.
- Maldiciones.

Guardián: El Caballero Maldito.

Llaves por nivel: 2.

Tiempo por nivel: 5 minutos.

## 23.2. Mundo II — Bosque ancestral

Ambientación:

- Bosques encantados.
- Ruinas cubiertas de vegetación.
- Raíces gigantes.
- Árboles ancestrales.
- Hongos luminosos.
- Niebla verde.
- Criaturas naturales.
- Magia ambiental.

Peligros:

- Raíces.
- Vegetación que ralentiza.
- Veneno.
- Esporas.
- Plantas hostiles.
- Trampas naturales.

Guardián: El Coloso Ancestral.

Llaves por nivel: 3.

Tiempo por nivel: 7 minutos.

## 23.3. Mundo III — Reino volcánico

Ambientación:

- Cavernas volcánicas.
- Lava.
- Roca oscura.
- Cenizas.
- Fuego.
- Puentes.
- Ruinas de forjas.
- Grietas incandescentes.

Peligros:

- Lava.
- Calor.
- Explosiones.
- Derrumbes.
- Fuego.
- Plataformas inestables.

Guardián: El Dragón Infernal.

Llaves por nivel: 4.

Tiempo por nivel: 10 minutos.

## 23.4. Mundo IV — Santuario del vacío helado

Ambientación:

- Ruinas congeladas.
- Cristales.
- Nieve.
- Hielo.
- Arquitectura celestial.
- Portales.
- Energía oscura.
- Espacios distorsionados.

Peligros:

- Congelación.
- Superficies resbaladizas.
- Tormentas.
- Runas mágicas.
- Distorsiones.
- Rayos.
- Maldiciones.

Guardián: El Soberano del Vacío.

Llaves por nivel: 5.

Tiempo por nivel: 15 minutos.

## 23.5. Condiciones ambientales

Las condiciones ambientales no serán exclusivamente decorativas.

Deberán afectar al jugador, enemigos y compañeros según sus resistencias e inmunidades.

Ejemplos:

- Hielo modifica fricción.
- Vegetación reduce velocidad.
- Lava provoca daño.
- Calor puede afectar resistencia.
- Niebla modifica visibilidad.
- Gases provocan estados alterados.
- Viento afecta determinados proyectiles cuando corresponda.

Mantener señales visuales claras para que el jugador comprenda los peligros.

---

# 24. PROGRESIÓN DE DIFICULTAD

Implementar dificultad progresiva combinando:

- Mayor tamaño de laberintos.
- Mayor complejidad.
- Más bifurcaciones.
- Más rutas alternativas.
- Más enemigos.
- Enemigos más inteligentes.
- Nuevas habilidades enemigas.
- Más trampas.
- Acertijos más complejos.
- Mayor coordinación enemiga.
- Condiciones ambientales más peligrosas.
- Jefes más exigentes.

Evitar que la dificultad dependa únicamente de aumentar la vida de los enemigos.

Centralizar la configuración de dificultad.

Utilizar curvas de progresión y presupuestos de aparición de enemigos.

No generar encuentros imposibles de superar con los recursos razonablemente disponibles.

---

# 25. SISTEMA DE LLAVES

Las llaves serán elementos obligatorios para desbloquear la salida.

Cantidad por nivel:

- Mundo I: 2.
- Mundo II: 3.
- Mundo III: 4.
- Mundo IV: 5.

Implementar obtención mediante:

- Exploración.
- Derrota de enemigos.
- Resolución de acertijos.
- Activación de mecanismos.

Cada llave tendrá:

- Modelo.
- Icono.
- Identificador.
- Efecto luminoso.
- Animación.
- Sonido de obtención.

Mostrar el progreso en el HUD.

Ejemplo:

```text
Llaves: 2/3
```

No permitir abrir la salida hasta conseguir todas las llaves requeridas.

Las llaves obligatorias no podrán desaparecer permanentemente por errores físicos, caídas o destrucción de entidades.

Si una llave pertenece a un enemigo, garantizar su recuperación después de derrotarlo.

---

# 26. SISTEMA DE SALIDA

Implementar una salida claramente identificable y visualmente diferenciada por mundo.

Puede adoptar la forma de:

- Portal ancestral.
- Puerta monumental.
- Arco mágico.
- Mecanismo de transporte.

La apariencia deberá ser coherente con la ambientación.

Implementar:

- Estado bloqueado.
- Indicador de llaves faltantes.
- Estado desbloqueado.
- Animación de apertura.
- Efectos de energía.
- Sonidos.
- Interacción mediante E o clic válido.
- Transición de finalización.

En niveles de guardián, exigir además la derrota del jefe y la obtención de la reliquia correspondiente.

---

# 27. TEMPORIZADOR

Implementar temporizador independiente por nivel.

| Mundo | Tiempo |
|---|---:|
| I | 5 minutos |
| II | 7 minutos |
| III | 10 minutos |
| IV | 15 minutos |

Mostrar minutos y segundos en el HUD.

Implementar:

- Advertencias visuales.
- Advertencias sonoras.
- Cambio de color cuando quede poco tiempo.
- Registro de tiempo utilizado.
- Pausa en estados permitidos.
- Protección contra valores negativos.
- Finalización por agotamiento.

Si el tiempo llega a cero:

- Mostrar derrota.
- Registrar el resultado.
- Permitir reiniciar el nivel.
- Conservar niveles completados previamente.

No aplicar penalizaciones directas de tiempo por fallar acertijos.

Las modalidades especiales y el capítulo final podrán utilizar reglas temporales propias configurables.

---

# 28. SISTEMA DE MONEDAS Y ECONOMÍA

Implementar monedas recogibles y recompensas económicas.

Las monedas se obtendrán mediante:

- Exploración.
- Derrota de enemigos.
- Derrota de jefes.
- Misiones.
- Acertijos.
- Logros.
- Secretos.
- Desafíos.
- Finalización de niveles.

Las monedas podrán utilizarse para:

- Comprar pociones.
- Comprar munición.
- Comprar pistas.
- Revelar partes del minimapa.
- Comprar cosméticos.
- Comprar objetos especiales.

No permitir comprar armas.

Implementar:

- Saldo.
- Historial interno de transacciones.
- Precios.
- Descuentos.
- Validación de saldo.
- Recompensas.
- Animaciones de recogida.
- Sonidos.
- Indicadores.
- Persistencia.

Las monedas también contribuirán a estadísticas y puntuación.

Evitar saldos negativos y duplicación de recompensas.

---

# 29. SISTEMA DE TIENDAS

Implementar dos tipos de tiendas.

## 29.1. Tienda principal

Disponible antes de iniciar un nivel.

Permitirá preparar al personaje.

Mostrar:

- Saldo.
- Productos.
- Iconos.
- Descripciones.
- Precios.
- Disponibilidad.
- Cantidades.
- Capacidad del inventario.

## 29.2. Comerciantes dentro del laberinto

Implementar NPC comerciantes tridimensionales ubicados en habitaciones seguras.

Permitir interacción mediante E o clic.

Los comerciantes tendrán:

- Modelo.
- Animaciones.
- Diálogos.
- Inventario comercial.
- Productos exclusivos.
- Precios variables.
- Disponibilidad variable.
- Influencia de reputación.
- Identidad según mundo.

Los enemigos no deberán convertir arbitrariamente una habitación comercial segura en una zona imposible de utilizar.

No permitir compras si el jugador no dispone de espacio o saldo suficiente.

---

# 30. SISTEMA DE INTERACCIÓN

Permitir interacción mediante:

- Tecla E.
- Clic del mouse.

Aplicar interacción contextual.

Los objetos interactivos incluirán:

- Puertas.
- Llaves.
- Palancas.
- Botones.
- Cofres.
- NPC.
- Comerciantes.
- Bloques.
- Runas.
- Reliquias.
- Mecanismos.
- Objetos recogibles.
- Compañeros incapacitados.

Implementar:

- Distancia máxima.
- Línea de visión cuando corresponda.
- Selección de objetivo.
- Prioridad contextual.
- Validación física.
- Prevención de interacciones a través de paredes.

## 30.1. Indicadores visuales

Combinar:

- Contorno luminoso.
- Icono.
- Texto contextual.

Ejemplo:

```text
[E] Abrir puerta
```

No mostrar indicadores de objetos que el jugador no puede descubrir legítimamente.

---

# 31. SISTEMA DE ACERTIJOS

Implementar acertijos mecánicos, lógicos y ambientales.

## 31.1. Mecánicos

- Palancas.
- Botones.
- Placas de presión.
- Bloques desplazables.
- Puertas.
- Engranajes.
- Secuencias de mecanismos.

## 31.2. Lógica y memoria

- Símbolos.
- Colores.
- Patrones.
- Secuencias.
- Códigos.
- Memorización.

## 31.3. Ambientales

- Antorchas.
- Espejos.
- Conductos de energía.
- Cristales.
- Runas.
- Elementos del escenario.

## 31.4. Requisitos

- Generación válida.
- Solución verificable.
- Dificultad progresiva.
- Acertijos exclusivos por mundo.
- Señales visuales.
- Sonidos.
- Animaciones.
- Recompensas.
- Reinicio del mecanismo cuando sea necesario.

## 31.5. Penalizaciones

Los errores podrán provocar:

- Activación de trampas.
- Daño.
- Aparición de enemigos.
- Activación de peligros.

No descontar directamente segundos del temporizador por una respuesta incorrecta.

No generar situaciones irreversibles que impidan completar un nivel obligatorio.

---

# 32. SISTEMA DE PISTAS

Implementar pistas opcionales adquiribles mediante monedas.

Tipos:

- Flechas luminosas temporales.
- Revelación parcial del minimapa.
- Localización aproximada de llaves.
- Orientación hacia la salida.
- Advertencias de trampas.
- Ayuda para acertijos.
- Detección de habitaciones secretas.

Las pistas tendrán:

- Precio.
- Duración.
- Alcance.
- Tipo.
- Descripción.
- Efecto visual.
- Efecto sonoro.

No resolver automáticamente todos los acertijos.

La ayuda debe orientar al jugador sin eliminar completamente la exploración.

---

# 33. SISTEMA DE TRAMPAS

Implementar trampas mecánicas, ambientales y mágicas.

## 33.1. Mecánicas

- Pinchos.
- Cuchillas.
- Flechas.
- Martillos.
- Paredes móviles.
- Placas de presión.

## 33.2. Ambientales

- Lava.
- Gas.
- Hielo.
- Derrumbes.
- Fuego.
- Superficies peligrosas.

## 33.3. Mágicas

- Runas explosivas.
- Rayos.
- Maldiciones.
- Campos de ralentización.
- Zonas de energía.

## 33.4. Activación

Combinar:

- Proximidad.
- Ciclos temporales.
- Placas.
- Mecanismos.
- Errores en acertijos.
- Eventos.

Cada trampa deberá tener estados como:

- Inactiva.
- Advertencia.
- Activación.
- Daño.
- Recuperación.
- Desactivada.

## 33.5. Interacción

Las trampas podrán afectar al jugador y enemigos.

Permitir atraer enemigos hacia trampas.

Algunas trampas podrán desactivarse.

Aplicar inmunidades según la entidad.

Mostrar señales anticipadas mediante:

- Sonido.
- Animación.
- Partículas.
- Cambios de iluminación.
- Indicadores ambientales.

No generar trampas sin posibilidad razonable de evasión.

---

# 34. SISTEMA DE ENEMIGOS

Implementar cinco tipos de enemigos normales por mundo.

Combinar enemigos exclusivos y enemigos compartidos con variantes ambientales.

Cada enemigo tendrá:

- Modelo tridimensional.
- Animaciones.
- Salud.
- Daño.
- Velocidad.
- Alcance.
- Resistencias.
- Vulnerabilidades.
- Inmunidades.
- Sensibilidad de detección.
- Patrón de comportamiento.
- Recompensas.
- Sonidos.
- Efectos visuales.
- Máquina de estados.

## 34.1. Catálogo de referencia

Los siguientes enemigos son propuestas concretas de implementación, ajustables según los modelos disponibles.

### Mundo I

- Esqueleto guerrero.
- Arquero no muerto.
- Caballero corrupto.
- Acechador de catacumbas.
- Hechicero maldito.

### Mundo II

- Guardián de raíces.
- Lobo ancestral.
- Criatura de esporas.
- Arquero silvestre.
- Chamán del bosque.

### Mundo III

- Guerrero ígneo.
- Elemental de lava.
- Sabueso infernal.
- Lanzador de fuego.
- Centinela volcánico.

### Mundo IV

- Guerrero congelado.
- Espectro del vacío.
- Arquero de hielo.
- Elemental cristalino.
- Hechicero dimensional.

Se podrán reutilizar arquetipos de comportamiento con modelos, atributos y efectos diferentes.

---

# 35. INTELIGENCIA ARTIFICIAL ENEMIGA

Implementar inteligencia artificial avanzada.

Combinar enemigos:

- Agresivos.
- Defensivos.
- Tácticos.
- Patrulleros.
- Perseguidores.
- Centinelas.
- Enemigos de apoyo.

## 35.1. Estados

Implementar estados equivalentes a:

- Idle.
- Patrol.
- Suspicious.
- Investigate.
- Detect.
- Chase.
- Attack.
- Defend.
- Dodge.
- Retreat.
- Search.
- Return.
- Stunned.
- Dead.

Cada enemigo deberá utilizar los estados que correspondan a su comportamiento.

## 35.2. Detección

Combinar:

- Visión.
- Sonido.
- Proximidad.

Implementar:

- Campo visual.
- Distancia visual.
- Línea de visión.
- Raycasting.
- Obstáculos.
- Sensibilidad individual.
- Detección de pasos.
- Detección de ataques.
- Detección de explosiones.
- Modificadores ambientales.

Los enemigos no deben conocer permanentemente la posición exacta del jugador a través de paredes.

## 35.3. Pérdida del objetivo

Como comportamiento inicial configurable:

- Buscar la última posición conocida.
- Investigar sonidos.
- Recorrer una zona limitada.
- Abandonar la búsqueda después de un tiempo.
- Regresar a patrullar.

Evitar persecuciones infinitas cuando no exista una ruta válida.

## 35.4. Navegación

Implementar un sistema híbrido:

- A* sobre la representación lógica.
- Navegación espacial o NavMesh donde aporte beneficios.
- Evitación dinámica de obstáculos.
- Separación entre agentes.
- Replanificación de rutas.
- Detección de bloqueos.
- Navegación por habitaciones.
- Navegación por puertas.
- Evasión de trampas.

No recalcular rutas complejas para todos los enemigos en cada frame.

## 35.5. Inteligencia grupal

Implementar:

- Coordinación.
- Rodeos.
- Protección de aliados.
- Distribución de posiciones.
- Ataques organizados.
- Cobertura.
- Priorización de objetivos.
- Retirada táctica.
- Apoyo entre enemigos.
- Uso de habilidades complementarias.

Evitar que todos los enemigos se acumulen exactamente en el mismo punto.

## 35.6. Escalado

Incrementar progresivamente:

- Estadísticas.
- Inteligencia.
- Habilidades.
- Estrategias.
- Coordinación.
- Resistencias.
- Variedad de ataques.

---

# 36. RANGOS DE ENEMIGOS

Implementar:

- Normales.
- Élite.
- Campeones.
- Mini-jefes.

Los enemigos especiales tendrán:

- Apariencia diferenciada.
- Estadísticas modificadas.
- Habilidades adicionales.
- Patrones avanzados.
- Recompensas superiores.
- Indicadores visuales.
- Mayor complejidad táctica.

Su aparición combinará:

- Aleatoriedad controlada.
- Zonas especiales.
- Eventos.
- Encuentros específicos.

Los mini-jefes deberán tener enfrentamientos diseñados y no ser únicamente enemigos normales con más HP.

---

# 37. SISTEMA DE RECOMPENSAS

Los enemigos y jefes podrán entregar:

- Monedas.
- Pociones.
- Armas.
- Munición.
- Objetos especiales.
- Experiencia.

Implementar tablas de recompensas.

Combinar:

- Recompensas garantizadas.
- Recompensas aleatorias.
- Recompensas especiales.

La probabilidad dependerá de:

- Tipo de enemigo.
- Rango.
- Mundo.
- Nivel.
- Suerte del jugador.
- Condiciones especiales.

Las armas deberán proceder de estas recompensas.

Evitar recompensas duplicadas por procesar varias veces el evento de muerte de una entidad.

---

# 38. SISTEMA DE COMPAÑEROS NPC

Implementar NPC estáticos y dinámicos.

Algunos NPC podrán reclutarse como compañeros.

El reclutamiento dependerá de:

- Progresión.
- Misiones.
- Reputación.
- Relaciones.
- Condiciones narrativas.

El jugador podrá llevar un máximo de dos compañeros simultáneamente.

El equipo tendrá un máximo de tres integrantes contando al protagonista.

## 38.1. Clases

- Guerrero.
- Mago.
- Sanador.
- Explorador.

Cada clase tendrá funciones diferenciadas.

### Guerrero

- Combate cercano.
- Protección.
- Bloqueo.
- Atracción de enemigos.

### Mago

- Ataques mágicos.
- Control de área.
- Estados alterados.

### Sanador

- Protección.
- Asistencia.
- Uso de consumibles disponibles.
- Apoyo defensivo.
- Reanimación cuando corresponda.

### Explorador

- Detección de peligros.
- Apoyo a distancia.
- Movilidad.
- Información de exploración.

## 38.2. Inteligencia artificial

Implementar:

- Seguimiento.
- Navegación.
- Formación.
- Distancia respecto al jugador.
- Evasión de obstáculos.
- Evasión de trampas.
- Selección de objetivos.
- Ataque.
- Defensa.
- Apoyo.
- Retirada.
- Uso de habilidades.
- Reacciones a órdenes.

Los compañeros no deben bloquear permanentemente el movimiento del jugador.

---

# 39. SALUD Y DERROTA DE COMPAÑEROS

Cada compañero tendrá HP independiente.

Cuando su salud llegue a cero:

- Entrará en estado de incapacitación.
- Mostrará animación correspondiente.
- Aparecerá un indicador.
- Comenzará un tiempo límite de reanimación.
- Dejará de realizar acciones normales.

El jugador podrá reanimarlo mediante interacción E o consumibles apropiados.

La reanimación recuperará una cantidad parcial de salud configurable.

Si el tiempo límite se agota, el compañero quedará fuera de combate hasta completar o reiniciar el nivel.

No eliminar permanentemente al compañero por un único fallo de reanimación.

Mostrar:

- Nombre.
- Icono.
- HP.
- Estado.
- Tiempo de reanimación.
- Clase.

---

# 40. PROGRESIÓN DE COMPAÑEROS

Implementar un sistema RPG independiente para cada compañero.

Incluir:

- Experiencia.
- Nivel.
- Atributos.
- Puntos asignables.
- Habilidades.
- Especialización.
- Equipamiento intercambiable.
- Inventario individual.
- Recompensas.
- Menú de administración.
- Guardado automático.

Las armas equipadas deberán conservar estadísticas base fijas.

Evitar duplicar objetos entre inventarios al transferir equipamiento.

---

# 41. SISTEMA DE ÓRDENES A COMPAÑEROS

Implementar un sistema híbrido:

- Inteligencia autónoma.
- Rueda radial.
- Teclas personalizables.
- Órdenes individuales.
- Órdenes grupales.

Órdenes:

- Atacar.
- Defender.
- Esperar.
- Retirarse.
- Apoyar.
- Seguir.
- Priorizar objetivo.
- Proteger al protagonista.

Modos de comportamiento:

- Agresivo.
- Defensivo.
- Equilibrado.
- Apoyo.

Implementar coordinación de habilidades, formaciones y distancias.

Las órdenes deberán mostrar confirmación visual.

La inteligencia artificial deberá manejar situaciones donde una orden sea temporalmente imposible.

---

# 42. SISTEMA DE JEFES

Implementar cuatro guardianes principales y un antagonista definitivo.

Cada jefe tendrá:

- Identidad.
- Modelo.
- Historia.
- Personalidad.
- Motivación.
- Arena.
- Barra de salud.
- Música exclusiva.
- Animaciones.
- Ataques.
- Habilidades.
- Resistencias.
- Puntos débiles.
- Fases.
- Recompensas.
- Cinemática de presentación.
- Cinemática de derrota.

## 42.1. Combate dinámico cinematográfico

Implementar entre dos y cuatro fases según la importancia y dificultad del jefe.

Las fases podrán incluir:

- Patrones iniciales.
- Transformaciones.
- Nuevos poderes.
- Invocación de enemigos.
- Destrucción del escenario.
- Activación de peligros.
- Puntos débiles.
- Ventanas de vulnerabilidad.
- Mecanismos.
- Acertijos.
- Poder definitivo.

La transición entre fases deberá estar claramente comunicada.

Implementar inteligencia artificial que adapte determinados patrones al comportamiento del jugador.

No utilizar una adaptación que haga imposible ganar o invalide arbitrariamente las acciones del jugador.

---

# 43. ARENAS DE JEFES

Implementar un sistema híbrido avanzado.

Cada jefe tendrá una arena principal diseñada específicamente para sus mecánicas.

Complementar el diseño mediante elementos procedurales controlados.

Incluir:

- Integración con el laberinto.
- Entradas especiales.
- Puertas que se cierran durante el combate.
- Obstáculos secundarios variables.
- Plataformas móviles.
- Paredes móviles.
- Elementos destructibles.
- Trampas.
- Mecanismos.
- Transformaciones.
- Cambios de iluminación.
- Partículas.
- Música dinámica.
- Espacios para compañeros.
- Zonas seguras temporales.

Validar que la arena conserve rutas utilizables durante todas las fases.

No generar obstáculos que impidan alcanzar puntos débiles o mecanismos obligatorios.

---

# 44. LOS CUATRO GUARDIANES PRINCIPALES

## 44.1. Guardián I — El Caballero Maldito

Identidad:

Antiguo guerrero corrompido, vinculado al pasado del protagonista.

Especialidades:

- Combate cuerpo a cuerpo.
- Espada pesada.
- Escudos.
- Contraataques.
- Ondas de energía oscura.
- Bloqueos.
- Ataques cargados.

Diseñar fases que obliguen al jugador a combinar ataque, bloqueo, esquiva y aprovechamiento de ventanas de vulnerabilidad.

## 44.2. Guardián II — El Coloso Ancestral

Identidad:

Entidad gigantesca vinculada a la naturaleza y los recuerdos del mundo ancestral.

Especialidades:

- Control del entorno.
- Raíces.
- Invocación de criaturas.
- Ataques de área.
- Transformación de zonas de combate.
- Mecanismos naturales.

Diseñar puntos débiles accesibles después de resolver mecanismos o evitar determinados ataques.

## 44.3. Guardián III — El Dragón Infernal

Identidad:

Criatura ancestral corrompida por energía volcánica.

Especialidades:

- Ataques aéreos.
- Fuego.
- Explosiones.
- Ataques de área.
- Transformación de la arena.
- Lava.
- Ataques terrestres.

Diseñar ventanas de combate accesibles para armas cuerpo a cuerpo, de modo que no sea obligatorio disponer de un arma a distancia para derrotarlo.

## 44.4. Guardián IV — El Soberano del Vacío

Identidad:

Entidad poderosa relacionada con el espacio, los recuerdos y la corrupción divina.

Especialidades:

- Teletransportación.
- Magia avanzada.
- Ilusiones.
- Congelación.
- Manipulación espacial.
- Invocaciones.
- Distorsiones.

Diseñar mecánicas que permitan distinguir ilusiones, encontrar puntos débiles y aprovechar ventanas de vulnerabilidad.

---

# 45. SISTEMA DE RELIQUIAS

Implementar cuatro reliquias ancestrales.

Cada reliquia se obtendrá al derrotar al guardián correspondiente.

Cada una deberá proporcionar:

- Poderes.
- Bonificaciones permanentes.
- Recuerdos.
- Revelaciones narrativas.
- Progresión hacia el enfrentamiento final.

## 45.1. Propuesta de reliquias

### Reliquia I — Alma ancestral

Relacionada con:

- Recuerdos.
- Vitalidad.
- Defensa.

### Reliquia II — Esencia vital

Relacionada con:

- Agilidad.
- Resistencia.
- Movilidad.

### Reliquia III — Corazón del poder

Relacionada con:

- Fuerza.
- Daño.
- Poder ofensivo.

### Reliquia IV — Fragmento divino

Relacionada con:

- Energía.
- Identidad.
- Acceso al enfrentamiento definitivo.

Los nombres y valores exactos podrán ajustarse, conservando sus funciones narrativas y jugables.

No permitir obtener repetidamente la misma bonificación permanente al volver a derrotar un guardián.

---

# 46. HISTORIA PRINCIPAL

Desarrollar una narrativa original de fantasía épica y oscura.

La historia deberá combinar:

- Misterio.
- Aventura.
- Supervivencia.
- Corrupción.
- Traición.
- Recuerdos perdidos.
- Redención.
- Poder ancestral.
- Decisiones morales.

El protagonista despertará sin recuerdos, afectado por una maldición.

Descubrirá que los cuatro mundos están conectados mediante laberintos alterados por una entidad divina desterrada.

Durante su aventura conocerá:

- Comerciantes.
- Aliados.
- Guardianes.
- Personajes misteriosos.
- Supervivientes.
- Entidades ancestrales.

Encontrará:

- Documentos.
- Inscripciones.
- Recuerdos.
- Reliquias.
- Mensajes ocultos.
- Revelaciones.

La historia deberá progresar a través de los cuatro mundos.

Cada guardián tendrá una motivación propia y una relación con la corrupción del universo.

No presentar a todos los guardianes como enemigos sin historia.

---

# 47. ANTAGONISTA PRINCIPAL

El antagonista será un dios caído o divinidad desterrada.

Características:

- Busca recuperar su poder mediante las cuatro reliquias.
- Está relacionado con la maldición del protagonista.
- Corrompió a los guardianes.
- Manipula los laberintos.
- Controla criaturas.
- Aparece progresivamente.
- Se comunica mediante visiones.
- Oculta su verdadera relación con el protagonista.
- Posee transformaciones.
- Tiene poderes divinos y dimensionales.

Desarrollar una motivación narrativa coherente.

Evitar revelar toda su historia durante la introducción.

Utilizar diálogos, recuerdos y eventos para construir el misterio.

---

# 48. ENFRENTAMIENTO DEFINITIVO

Después de completar los cuarenta niveles y obtener las cuatro reliquias, desbloquear un capítulo especial.

## 48.1. Etapa 1 — Laberinto definitivo

Generar un laberinto especial que combine:

- Enemigos de los cuatro mundos.
- Trampas.
- Acertijos.
- Condiciones ambientales.
- Secretos.
- Mecanismos.
- Recuerdos.

Validar su dificultad y accesibilidad.

## 48.2. Etapa 2 — Forma del dios caído

Primer enfrentamiento directo.

Implementar:

- Ataques divinos.
- Magia.
- Patrones avanzados.
- Invocaciones.
- Cinemática.

## 48.3. Etapa 3 — Transformación divina

Implementar:

- Transformación del antagonista.
- Combate multidimensional.
- Destrucción controlada de escenarios.
- Poderes de los cuatro guardianes.
- Cambios de arena.
- Nuevos peligros.

## 48.4. Etapa 4 — Despertar del protagonista

Activar las cuatro reliquias.

Implementar:

- Recuperación de recuerdos.
- Revelación narrativa.
- Transformación temporal.
- Desbloqueo temporal de poderes.
- Ataques especiales.
- Efectos cinematográficos.

## 48.5. Etapa 5 — Desenlace

Presentar el final correspondiente a las decisiones del jugador.

Incluir:

- Cinemática.
- Música.
- Resolución narrativa.
- Recompensa.
- Logro.
- Estadísticas finales.
- Desbloqueo del Endgame.

---

# 49. SISTEMA DE MÚLTIPLES FINALES

Implementar cuatro finales.

## 49.1. Final bueno — La redención

El protagonista rompe la maldición y libera a los cuatro mundos de la oscuridad.

## 49.2. Final oscuro — El nuevo dios

El protagonista absorbe el poder del antagonista y se convierte en el nuevo soberano de los laberintos.

## 49.3. Final de sacrificio — El último guardián

El protagonista renuncia a su libertad para sellar definitivamente la amenaza.

## 49.4. Final secreto — La verdadera ascensión

Se desbloquea al cumplir requisitos especiales relacionados con:

- Recuerdos ocultos.
- Misiones.
- Secretos.
- Reputación.
- Exploración.
- Decisiones.

## 49.5. Reglas

Los finales dependerán de una combinación de:

- Decisiones.
- Reputación.
- Misiones.
- Exploración.
- Recuerdos.
- Elección final.

Cada final tendrá:

- Cinemática propia.
- Música propia.
- Logro.
- Recompensa cosmética.
- Registro en estadísticas.

Definir las condiciones mediante datos configurables y verificables.

Permitir descubrir finales alternativos mediante repetición de contenido o Nueva partida+.

---

# 50. SISTEMA DE DIÁLOGOS

Implementar diálogos interactivos con NPC.

Incluir:

- Nombre del personaje.
- Retrato o representación.
- Texto.
- Respuestas múltiples.
- Consecuencias.
- Condiciones.
- Reputación.
- Misiones.
- Información secreta.
- Animaciones.
- Sonidos.
- Cámara contextual.
- Subtítulos.
- Historial.
- Opción de omitir.

Utilizar árboles de diálogo basados en datos.

Cada nodo podrá contener:

- Identificador.
- Texto.
- Personaje.
- Respuestas.
- Condiciones.
- Eventos.
- Recompensas.
- Cambios de reputación.
- Siguiente nodo.

La historia principal deberá conservar la estructura de cuatro mundos.

No permitir que una elección secundaria bloquee permanentemente la campaña.

---

# 51. SISTEMA DE REPUTACIÓN

Implementar reputación:

- Global.
- Por mundo.
- Individual por NPC.

La reputación afectará:

- Precios.
- Descuentos.
- Disponibilidad de misiones.
- Objetos especiales.
- Pistas.
- Ayuda.
- Reclutamiento.
- Diálogos.
- Acceso a secretos.
- Recompensas.

Las acciones del jugador podrán aumentar o disminuir reputación.

Mostrar cambios mediante notificaciones.

Implementar límites configurables.

Una reputación negativa no deberá impedir permanentemente completar la campaña principal.

---

# 52. SISTEMA DE MISIONES

Implementar:

- Misiones principales.
- Misiones secundarias.
- Misiones procedurales.
- Misiones secretas.
- Desafíos especiales.

Cada misión tendrá:

- Identificador.
- Nombre.
- Descripción.
- Objetivos.
- Estado.
- Condiciones.
- NPC asociado.
- Mundo.
- Recompensas.
- Progreso.
- Eventos.

Estados posibles:

- Bloqueada.
- Disponible.
- Activa.
- Completada.
- Fallida.
- Entregada.

Ejemplos:

- Encontrar reliquias.
- Derrotar enemigos.
- Resolver acertijos.
- Recuperar objetos.
- Rescatar NPC.
- Descubrir habitaciones.
- Superar desafíos.
- Ayudar compañeros.

Mostrar seguimiento de objetivos en el HUD.

Las misiones secundarias serán opcionales.

Evitar generar misiones procedurales con objetivos inexistentes o inaccesibles.

---

# 53. SISTEMA DE LOGROS

Implementar logros relacionados con:

- Progresión.
- Exploración.
- Combate.
- Supervivencia.
- Economía.
- Acertijos.
- Compañeros.
- Jefes.
- Secretos.
- Finales.
- Endgame.

Rarezas:

- Común.
- Poco común.
- Raro.
- Épico.
- Legendario.

Implementar:

- Logros ocultos.
- Progreso parcial.
- Notificaciones animadas.
- Sonidos.
- Iconos.
- Fecha de desbloqueo.
- Descripción.
- Recompensas.

Las recompensas podrán incluir:

- Monedas.
- Experiencia.
- Títulos.
- Skins.
- Efectos cosméticos.

Evitar entregar varias veces la recompensa de un mismo logro.

---

# 54. PERSONALIZACIÓN COSMÉTICA

Implementar un sistema cosmético completo.

Incluir:

- Skins completas.
- Cascos.
- Armaduras.
- Pantalones.
- Botas.
- Guantes.
- Capas.
- Colores.
- Accesorios.
- Auras.
- Partículas.
- Cosméticos exclusivos por mundo.
- Cosméticos de logros.
- Cosméticos de finales.
- Cosméticos del Endgame.

Implementar vista previa tridimensional de 360 grados.

Permitir rotar y acercar el personaje.

Guardar automáticamente la selección.

Los cosméticos no modificarán estadísticas ni proporcionarán ventajas jugables.

Los elementos modulares deberán ser compatibles con el rig del personaje.

Si los recursos disponibles no permiten una pieza modular exacta, utilizar una alternativa visual compatible y documentar la limitación.

No presentar una opción cosmética como funcional si no modifica realmente la apariencia.

---

# 55. SISTEMA DE MINIMAPA

Implementar minimapa dinámico con fog of war.

Mostrar:

- Posición del jugador.
- Orientación.
- Zonas exploradas.
- Pasillos descubiertos.
- Habitaciones descubiertas.
- Compañeros.
- Objetivos conocidos.
- Comerciantes descubiertos.
- Puertas conocidas.
- Salida cuando sea descubierta o revelada.
- Pistas temporales.

Las zonas no exploradas deberán permanecer ocultas.

Implementar:

- Actualización durante el movimiento.
- Revelación progresiva.
- Ampliación del mapa.
- Configuración de tamaño.
- Configuración de transparencia.
- Indicadores.
- Revelación mediante pistas.
- Restauración coherente al reiniciar.

No mostrar automáticamente todas las llaves, trampas, enemigos y secretos.

Las pistas podrán revelar información temporal de manera controlada.

---

# 56. SISTEMA DE PUNTUACIÓN Y ESTADÍSTICAS

Implementar puntuación basada en parámetros configurables relacionados con:

- Niveles completados.
- Tiempo.
- Monedas.
- Enemigos derrotados.
- Acertijos.
- Secretos.
- Desafíos.

No establecer fórmulas definitivas sin documentarlas.

Mantener récords locales.

Registrar obligatoriamente:

1. Tiempo total de juego.
2. Enemigos derrotados.
3. Muertes del jugador.
4. Monedas recogidas.
5. Armas encontradas.
6. Tiempo de finalización de cada nivel.
7. Récord personal por mundo.
8. Pociones utilizadas.
9. Jefes derrotados.
10. Niveles completados.

Registrar adicionalmente cuando corresponda:

- Experiencia.
- Misiones.
- Logros.
- Finales.
- Secretos.
- Daño causado.
- Daño recibido.
- Compañeros reclutados.
- Reanimaciones.
- Semillas.
- Récords de Endgame.

Separar estadísticas de campaña, partidas personalizadas y modalidades especiales.

No presentar los récords locales como clasificaciones globales verificadas.

---

# 57. CONTENIDO POSTERIOR A LA CAMPAÑA

Implementar un sistema Endgame completo.

Desbloquear sus modalidades después de completar la historia.

## 57.1. Repetición de niveles

Permitir volver a jugar niveles desbloqueados para:

- Mejorar récords.
- Completar misiones.
- Encontrar secretos.
- Conseguir recompensas.
- Explorar nuevas semillas.

## 57.2. Nueva partida+

Permitir reiniciar la campaña conservando:

- Armas.
- Habilidades.
- Atributos.
- Cosméticos.
- Progreso persistente compatible.

Generar nuevas semillas.

Incrementar la dificultad.

Reiniciar los estados narrativos necesarios para descubrir finales alternativos.

Conservar un registro histórico de la campaña completada.

No crear múltiples partidas principales independientes.

## 57.3. Laberinto infinito

Implementar niveles procedurales ilimitados.

Aumentar progresivamente:

- Tamaño.
- Complejidad.
- Enemigos.
- Peligros.
- Dificultad.

Registrar récords personales.

La modalidad finalizará cuando el jugador sea derrotado o abandone.

## 57.4. Boss Rush

Implementar enfrentamientos consecutivos contra:

- Mini-jefes.
- Guardianes.
- Dios caído.

Utilizar reglas configurables de recuperación, equipamiento y dificultad.

Registrar:

- Jefes derrotados.
- Tiempo.
- Récord.
- Resultado.

## 57.5. Modo desafíos

Implementar desafíos de:

- Contrarreloj.
- Supervivencia.
- Combate.
- Exploración.
- Acertijos.

Utilizar semillas predeterminadas cuando corresponda.

Incluir objetivos, restricciones y recompensas.

## 57.6. Recompensas adicionales

- Logros exclusivos.
- Cosméticos.
- Récords.
- Títulos.
- Finales alternativos.

Mantener separado el estado temporal de las modalidades especiales del progreso principal para evitar corrupción de partidas.

---

# 58. INTERFAZ DE USUARIO

Implementar una interfaz moderna, minimalista y profesional.

Debe parecer la interfaz de un videojuego completo y no una página administrativa convencional.

Utilizar:

- HTML.
- CSS.
- JavaScript.
- Lucide Icons.
- Animaciones CSS.
- Transiciones.
- Paneles.
- Tooltips.
- Iconos personalizados.
- Efectos de iluminación moderados.

Mantener coherencia con la fantasía oscura.

Utilizar tipografía legible.

La paleta podrá adaptarse a cada mundo sin perder consistencia general.

Evitar:

- Saturación excesiva.
- Textos ilegibles.
- Botones sin funcionalidad.
- Paneles que oculten innecesariamente el escenario.
- Formularios genéricos sin adaptación visual.
- Animaciones que ralenticen la interacción.

---

# 59. MENÚ PRINCIPAL

Implementar un menú principal con fondo tridimensional o animado.

Incluir:

- Nueva partida.
- Continuar.
- Seleccionar mundo.
- Seleccionar nivel.
- Tutorial.
- Inventario o preparación.
- Personalización.
- Logros.
- Estadísticas.
- Endgame.
- Configuración.
- Créditos.
- Administración de partida.

Deshabilitar opciones que todavía no estén desbloqueadas.

Mostrar razones comprensibles.

Si existe una partida, solicitar confirmación antes de comenzar una nueva que sobrescriba el progreso.

---

# 60. SELECCIÓN DE MUNDOS Y NIVELES

Implementar una pantalla visual de selección de mundos.

Mostrar:

- Nombre.
- Imagen o representación tridimensional.
- Descripción.
- Progreso.
- Dificultad.
- Niveles completados.
- Estado del guardián.
- Reliquia.
- Estado de desbloqueo.

Implementar selección de niveles dentro de cada mundo.

Como regla inicial de progresión:

- Desbloquear el siguiente nivel al completar el anterior.
- Desbloquear el siguiente mundo al derrotar al guardián y conseguir su reliquia.
- Permitir repetir niveles desbloqueados.

Mostrar:

- Tiempo disponible.
- Llaves necesarias.
- Récord.
- Recompensas conocidas.
- Estado.

No permitir acceder a contenido bloqueado mediante botones normales de la interfaz.

---

# 61. HUD DEL VIDEOJUEGO

Implementar HUD con:

- Barra de HP.
- Barra de MP.
- Barra de SP.
- Nivel del personaje.
- Experiencia.
- Temporizador.
- Monedas.
- Llaves.
- Minimap.
- Arma activa.
- Munición.
- Cinco espacios de armas.
- Pociones.
- Tres habilidades equipadas.
- Cooldowns.
- Estados alterados.
- Objetivos de misión.
- Compañeros.
- Indicadores de interacción.
- Notificaciones.

Durante combates contra jefes mostrar:

- Nombre del jefe.
- Barra de salud.
- Fase.
- Indicadores relevantes.

El HUD deberá adaptarse a diferentes resoluciones de escritorio.

Permitir configurar escala y determinados elementos visuales.

---

# 62. MENÚ DE INVENTARIO

Implementar un inventario visual con:

- Armas.
- Pociones.
- Munición.
- Objetos especiales.
- Reliquias.
- Información de atributos.
- Habilidades.
- Equipamiento de compañeros.

Mostrar:

- Iconos.
- Descripciones.
- Estadísticas.
- Cantidades.
- Capacidad.
- Acciones disponibles.

Permitir:

- Equipar.
- Desequipar.
- Seleccionar.
- Consumir.
- Comparar.
- Reemplazar.
- Transferir objetos permitidos.
- Descartar objetos permitidos.

No permitir descartar llaves obligatorias ni reliquias necesarias para la historia.

Respetar los límites de cinco armas y cinco pociones totales.

---

# 63. MENÚ DE PAUSA

Implementar pausa real.

Opciones:

- Continuar.
- Reiniciar nivel.
- Inventario.
- Configuración.
- Controles.
- Regresar al menú principal.

Al pausar:

- Detener el temporizador.
- Detener acciones jugables.
- Detener inteligencia artificial.
- Detener simulación física jugable.
- Bloquear entradas de combate.
- Ajustar audio cuando corresponda.

Solicitar confirmación antes de abandonar un intento con progreso no guardado.

---

# 64. TUTORIAL

Implementar tutorial inicial interactivo.

Enseñar:

- Movimiento.
- Cámara.
- Carrera.
- Salto.
- Interacción.
- Recogida de llaves.
- Uso de armas.
- Ataque.
- Defensa.
- Esquiva.
- Pociones.
- Habilidades.
- Minimap.
- Trampas.
- Acertijos.
- Salida.

Utilizar instrucciones contextuales.

Mostrar las teclas realmente configuradas.

Permitir omitir y volver a acceder al tutorial desde el menú.

No limitar el tutorial a una pantalla extensa de texto.

Introducir las mecánicas avanzadas progresivamente cuando sean desbloqueadas.

---

# 65. PANTALLAS DE VICTORIA Y DERROTA

## 65.1. Victoria de nivel

Mostrar:

- Nivel completado.
- Tiempo.
- Monedas.
- Enemigos derrotados.
- Experiencia.
- Recompensas.
- Puntuación.
- Récord.
- Misiones completadas.
- Siguiente nivel.

Realizar guardado automático al completar correctamente el nivel.

## 65.2. Derrota

Mostrar:

- Motivo de derrota.
- Tiempo.
- Progreso del intento.
- Estadísticas.
- Reiniciar.
- Regresar al menú.

No perder niveles completados previamente.

## 65.3. Final de campaña

Mostrar:

- Final obtenido.
- Tiempo total.
- Niveles completados.
- Guardianes derrotados.
- Jefes derrotados.
- Enemigos derrotados.
- Muertes.
- Monedas.
- Armas encontradas.
- Pociones utilizadas.
- Logros.
- Misiones.
- Récords.
- Modalidades Endgame desbloqueadas.

---

# 66. SISTEMA DE CINEMÁTICAS

Implementar cinemáticas tridimensionales dentro del motor.

Utilizar:

- Cámaras controladas.
- Interpolación.
- Animaciones.
- Iluminación.
- Partículas.
- Música.
- Subtítulos.
- Diálogos.
- Transiciones.

Incluir cinemáticas:

- Introducción.
- Presentación de mundos.
- Presentación de guardianes.
- Transiciones de fases.
- Derrota de guardianes.
- Obtención de reliquias.
- Revelaciones.
- Enfrentamiento definitivo.
- Cuatro finales.

Permitir omitir cinemáticas cuando sea apropiado.

Garantizar que omitir una cinemática ejecute igualmente los eventos narrativos necesarios.

Restaurar correctamente cámara, controles, físicas y HUD después de cada cinemática.

---

# 67. SISTEMA DE AUDIO

Utilizar un sistema híbrido.

Howler.js para:

- Música.
- Sonidos de interfaz.
- Sonidos generales.
- Transiciones.
- Cinemáticas.

Three.js Audio y PositionalAudio para:

- Enemigos.
- Compañeros.
- Pasos.
- Trampas.
- Antorchas.
- Proyectiles.
- Objetos.
- Fuentes ambientales.

Implementar:

- Audio espacial.
- Atenuación por distancia.
- Variaciones de sonidos.
- Música exclusiva por mundo.
- Música de combate.
- Música de jefes.
- Música de finales.
- Transiciones suaves.
- Control de volumen.
- Silencio.
- Pausa.
- Reanudación.

Categorías de volumen:

- General.
- Música.
- Efectos.
- Ambiente.
- Interfaz.
- Diálogos.

Respetar las restricciones de reproducción automática de audio de los navegadores.

Inicializar el audio después de una interacción válida del usuario cuando sea necesario.

No utilizar música protegida sin una licencia compatible.

---

# 68. EFECTOS VISUALES

Implementar:

- Antorchas dinámicas.
- Fuego.
- Humo.
- Polvo.
- Chispas.
- Niebla.
- Destellos.
- Explosiones.
- Proyectiles.
- Ondas de energía.
- Efectos elementales.
- Efectos de daño.
- Efectos de habilidades.
- Efectos de reliquias.
- Efectos de portales.
- Efectos de muerte.
- Efectos de recogida.
- Efectos ambientales.
- Auras cosméticas.

Utilizar partículas optimizadas.

Implementar object pooling.

Permitir reducir la cantidad y calidad de efectos.

No generar destellos intensos innecesarios.

Incluir opciones para reducir sacudidas de cámara y efectos visuales molestos.

---

# 69. RECURSOS Y MODELOS 3D

Utilizar un sistema híbrido profesional.

Proveedor principal: Quaternius.

Complementar con recursos compatibles de otros proveedores.

Utilizar:

- Modelos GLB/glTF.
- Animaciones esqueléticas.
- Texturas PBR.
- HDRI.
- Materiales procedurales.
- Geometrías generadas mediante código.

Proveedores de referencia para texturas y ambientes:

- Poly Haven.
- ambientCG.

Verificar las licencias específicas de cada recurso antes de incorporarlo.

No asumir que un proveedor dispone exactamente de todos los personajes, armas y guardianes definidos.

## 69.1. Formatos

Preferir GLB/glTF para:

- Personajes.
- Enemigos.
- Compañeros.
- Jefes.
- Elementos animados.

Permitir otros formatos compatibles para elementos estáticos cuando aporten beneficios.

Convertir recursos a formatos adecuados cuando sea posible.

## 69.2. Almacenamiento

Guardar recursos localmente en `public/assets/`.

Evitar depender permanentemente de servidores externos.

Implementar un manifiesto de recursos con:

- Identificador.
- Ruta.
- Tipo.
- Autor.
- Fuente.
- Licencia.
- Versión.
- Tamaño cuando corresponda.
- Alternativa.
- Estado de disponibilidad.

## 69.3. Recursos alternativos

Cuando falte un recurso:

- Intentar obtener una alternativa compatible.
- Utilizar un modelo procedural o recurso de respaldo.
- Mantener la funcionalidad.
- Registrar la sustitución.
- Evitar pantallas negras.

No inventar enlaces de descarga.

No crear referencias a archivos inexistentes.

No afirmar que se descargaron recursos cuando el entorno no permitió hacerlo.

---

# 70. SISTEMA DE CARGA INTELIGENTE

Implementar carga híbrida.

Combinar:

- Carga inicial.
- Carga por mundo.
- Carga asíncrona.
- Lazy loading.
- Precarga.
- Caché.
- Liberación de recursos.

## 70.1. Carga inicial

Cargar únicamente:

- Motor.
- Interfaz.
- Configuración.
- Recursos esenciales.
- Menú principal.

## 70.2. Carga por mundo

Cargar:

- Modelos.
- Texturas.
- Materiales.
- Enemigos.
- Audio.
- Trampas.
- Recursos específicos.

## 70.3. Carga anticipada

Precargar recursos del siguiente nivel cuando exista capacidad suficiente.

No perjudicar la estabilidad del nivel actual.

## 70.4. Pantallas de carga

Mostrar:

- Mundo.
- Nivel.
- Barra de progreso real.
- Estado de carga.
- Modelos.
- Texturas.
- Animaciones.
- Audio.
- Generación procedural.
- Inicialización de entidades.
- Consejos aleatorios.

No utilizar una barra de progreso falsa desconectada del proceso.

Cuando no pueda calcularse un porcentaje exacto, utilizar un indicador indeterminado y mostrar la etapa real.

## 70.5. Recuperación

Implementar:

- Reintentos limitados.
- Cancelación cuando corresponda.
- Validación de rutas.
- Recursos alternativos.
- Mensajes comprensibles.
- Retorno al menú ante errores críticos.

---

# 71. OPTIMIZACIÓN GRÁFICA

Implementar optimización híbrida avanzada.

Combinar:

- Configuración manual.
- Detección inicial.
- Adaptación automática.
- Monitoreo.
- Ajustes en tiempo real.

## 71.1. Presets

Implementar:

- Baja.
- Media.
- Alta.
- Ultra.

Configurar por preset:

- Resolución.
- Pixel ratio.
- Sombras.
- Texturas.
- Partículas.
- Postprocesamiento.
- Distancia de renderizado.
- LOD.
- Iluminación.
- Antialiasing.

Los valores exactos deberán centralizarse en configuración.

## 71.2. FPS

Objetivo inicial: 60 FPS.

Permitir seleccionar:

- 30 FPS.
- 60 FPS.
- 120 FPS.
- 144 FPS.
- Sin límite adicional.

Respetar las limitaciones del navegador, GPU y frecuencia de pantalla.

No garantizar FPS específicos en todos los equipos.

## 71.3. Técnicas

Implementar:

- Resolución dinámica.
- Level of Detail.
- Frustum Culling.
- Descarte de objetos ocultos cuando sea viable.
- InstancedMesh.
- Object pooling.
- Reutilización de materiales.
- Reutilización de geometrías.
- Compresión Draco.
- Compresión KTX2 cuando corresponda.
- Reducción de draw calls.
- Optimización de luces.
- Optimización de sombras.
- Optimización de colisionadores.
- Actualización adaptable de IA.
- Navegación escalonada.
- Liberación de RAM y VRAM.
- Monitoreo de FPS.

## 71.4. Calidad adaptativa

Utilizar mediciones durante intervalos suficientes.

Evitar cambios de calidad continuos por fluctuaciones pequeñas.

Aplicar histéresis y tiempos de estabilización.

Permitir desactivar la adaptación automática.

Guardar las preferencias.

---

# 72. CONFIGURACIÓN DEL VIDEOJUEGO

Implementar un menú de configuración dividido en categorías.

## 72.1. Gráficos

- Preset.
- Resolución.
- Escala de renderizado.
- Sombras.
- Texturas.
- Partículas.
- Antialiasing.
- Postprocesamiento.
- FPS objetivo.
- Optimización automática.
- Pantalla completa.

## 72.2. Audio

- Volumen general.
- Música.
- Efectos.
- Ambiente.
- Interfaz.
- Diálogos.

## 72.3. Controles

- Asignación de teclas.
- Sensibilidad.
- Inversión de ejes.
- Zoom.
- Restauración de valores.

## 72.4. Interfaz y accesibilidad

- Escala del HUD.
- Tamaño de textos.
- Subtítulos.
- Transparencia del minimapa.
- Reducción de sacudidas.
- Reducción de destellos.
- Indicadores visuales claros.

Guardar configuraciones independientemente del progreso de campaña.

---

# 73. SISTEMA DE GUARDADO

Utilizar `localStorage`.

Implementar una sola partida principal.

Realizar guardado automático al completar cada nivel.

Guardar también configuraciones y selecciones cosméticas cuando corresponda.

No implementar checkpoints dentro de los laberintos.

## 73.1. Información persistente

Guardar:

- Versión del esquema.
- Identificador de partida.
- Mundos.
- Niveles.
- Guardianes.
- Reliquias.
- Experiencia.
- Nivel del personaje.
- Atributos.
- Armas.
- Pociones.
- Munición.
- Monedas.
- Habilidades.
- Compañeros.
- Equipamiento.
- Misiones.
- Reputación.
- Diálogos relevantes.
- Recuerdos.
- Finales.
- Cosméticos.
- Logros.
- Estadísticas.
- Récords.
- Semillas.
- Endgame.
- Configuraciones.

## 73.2. Transacciones de progreso

Distinguir:

- Progreso confirmado.
- Estado temporal del intento.
- Estadísticas acumulativas.

Confirmar las recompensas del intento al completar correctamente el nivel.

Al morir o reiniciar, recuperar el estado correspondiente sin duplicar objetos.

---

# 74. RESPALDO Y RECUPERACIÓN

Implementar un sistema híbrido de almacenamiento seguro.

Incluir:

- Guardado automático.
- Copias de seguridad locales.
- Validación de estructura.
- Validación de integridad.
- Versionado.
- Migraciones.
- Exportación JSON.
- Importación JSON.
- Restauración.
- Eliminación.
- Confirmación de sobrescritura.

## 74.1. Exportación

Permitir descargar un archivo JSON con la partida.

Incluir metadatos de versión.

No incluir información innecesaria del navegador.

## 74.2. Importación

Validar:

- Tamaño razonable.
- Formato JSON.
- Esquema.
- Versión.
- Tipos.
- Límites.
- Identificadores.
- Valores.
- Compatibilidad.

No ejecutar código contenido en archivos importados.

No insertar texto importado directamente como HTML inseguro.

## 74.3. Recuperación

Si la partida principal está dañada:

- Intentar recuperar una copia válida.
- Informar al jugador.
- Evitar sobrescribir automáticamente la última copia válida con datos corruptos.

Manejar errores de cuota y disponibilidad de localStorage.

No afirmar que el almacenamiento local es invulnerable a manipulaciones.

No implementar un backend ni base de datos externa para este sistema.

---

# 75. MANEJO DE ERRORES

Implementar un ErrorManager centralizado.

Capturar:

- Errores de inicialización.
- Errores de carga.
- Errores asíncronos.
- Errores gráficos.
- Errores físicos.
- Errores de generación.
- Errores de almacenamiento.
- Errores de audio.
- Errores de navegación.
- Errores de recursos.

Implementar mensajes comprensibles en español.

## 75.1. Estrategias

| Error | Respuesta |
|---|---|
| Modelo faltante | Modelo alternativo |
| Textura dañada | Material alternativo |
| Animación inexistente | Animación compatible |
| Audio faltante | Continuar sin ese audio |
| Laberinto inválido | Regeneración controlada |
| Partida dañada | Recuperar respaldo |
| Rendimiento insuficiente | Reducir calidad |
| Pérdida de contexto WebGL | Intentar restaurar |
| Error físico | Reinicialización controlada |
| Navegador incompatible | Mostrar requisitos |
| Error crítico | Volver al menú |

Implementar:

- Reintentos limitados.
- Modo seguro.
- Diagnóstico.
- Exportación de registros.
- Validación de posiciones.
- Detección de personajes atrapados.
- Prevención de NaN.
- Prevención de valores infinitos.
- Limpieza de eventos.
- Limpieza de recursos.

Evitar que una excepción no controlada produzca una pantalla negra permanente.

No ocultar errores reales únicamente para mantener limpia la consola.

---

# 76. SISTEMA DE REGISTROS

Implementar Logger con niveles:

- DEBUG.
- INFO.
- WARN.
- ERROR.

Registrar información útil para diagnóstico:

- Inicialización.
- Recursos.
- Generación procedural.
- Cambios de nivel.
- Guardado.
- Recuperación.
- Rendimiento.
- Errores.

Evitar registros excesivos por frame.

Limitar el tamaño del historial.

Permitir exportar registros.

No registrar información sensible innecesaria.

---

# 77. PRUEBAS AUTOMATIZADAS

Implementar un sistema profesional de pruebas.

Utilizar:

- Vitest.
- Playwright.
- fast-check.
- ESLint.
- Prettier.

## 77.1. Pruebas unitarias

Verificar:

- Generadores pseudoaleatorios.
- Algoritmos de laberintos.
- BFS.
- A*.
- Fórmulas de daño.
- Atributos.
- Experiencia.
- Cooldowns.
- Inventarios.
- Capacidad.
- Economía.
- Pociones.
- Estados alterados.
- Llaves.
- Temporizador.
- Recompensas.
- Reputación.
- Misiones.
- Logros.
- Guardado.
- Migraciones.

## 77.2. Pruebas de integración

Verificar:

- Movimiento y físicas.
- Combate y animaciones.
- Daño y estados.
- Muerte y reinicio.
- Inventario y economía.
- Llaves y puertas.
- Acertijos y mecanismos.
- IA y navegación.
- Compañeros y órdenes.
- Jefes y fases.
- Misiones y diálogos.
- Finales y condiciones.
- Guardado y restauración.

## 77.3. Pruebas End-to-End

Utilizar Playwright para comprobar:

- Inicio del videojuego.
- Menú principal.
- Nueva partida.
- Tutorial.
- Selección de mundo.
- Selección de nivel.
- Carga.
- Movimiento.
- Interacción.
- Combate.
- Inventario.
- Pausa.
- Configuración.
- Victoria.
- Derrota.
- Guardado.
- Recarga del navegador.
- Importación.
- Exportación.
- Recuperación.
- Acceso al Endgame.

Crear escenarios de prueba reproducibles mediante semillas.

## 77.4. Pruebas procedurales

Generar miles de laberintos durante las pruebas especializadas.

Verificar:

- Conectividad.
- Accesibilidad de llaves.
- Accesibilidad de salida.
- Solución de acertijos.
- Posiciones válidas.
- Ausencia de bloqueos.
- Reproducibilidad.
- Distribución válida de enemigos.
- Distribución válida de trampas.
- Límites de reintentos.

Separar pruebas rápidas de pruebas exhaustivas.

## 77.5. Pruebas de rendimiento

Medir:

- Tiempo de generación.
- Tiempo de carga.
- FPS.
- Frame time.
- Draw calls.
- Cantidad de entidades.
- Memoria cuando sea observable.
- Liberación de recursos.
- Rendimiento después de cambiar repetidamente de nivel.

Documentar el hardware y entorno utilizado.

No inventar resultados.

## 77.6. Compatibilidad

Verificar, cuando el entorno lo permita:

- Chrome.
- Edge.
- Firefox.

Si un navegador no está disponible, documentarlo como pendiente de verificación.

---

# 78. COMANDOS DEL PROYECTO

Configurar los siguientes comandos:

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run test
npm run test:coverage
npm run test:e2e
npm run test:procedural
npm run test:performance
npm run validate
```

Cada comando debe realizar una acción real.

No crear scripts que únicamente impriman mensajes simulando una prueba.

El comando `validate` deberá ejecutar las verificaciones apropiadas del proyecto.

Documentar requisitos adicionales de Playwright y otras herramientas.

---

# 79. DOCUMENTACIÓN OBLIGATORIA

Crear y mantener los siguientes archivos.

## README.md

- Descripción.
- Requisitos.
- Instalación.
- Ejecución.
- Compilación.
- Controles.
- Solución de problemas.

## ARCHITECTURE.md

- Arquitectura.
- Módulos.
- ECS.
- Eventos.
- Estados.
- Flujo de datos.
- Físicas.
- Renderizado.
- Persistencia.

## GAME_DESIGN.md

- Historia.
- Mundos.
- Niveles.
- Mecánicas.
- Armas.
- Habilidades.
- Enemigos.
- Jefes.
- Compañeros.
- Economía.
- Finales.
- Endgame.

## CONTROLS.md

- Controles.
- Personalización.
- Conflictos.
- Acciones contextuales.

## ASSETS.md

- Recursos.
- Autores.
- Fuentes.
- Licencias.
- Rutas.
- Sustituciones.
- Recursos pendientes.

## TESTING.md

- Estrategia.
- Comandos.
- Cobertura.
- Resultados reales.
- Limitaciones.

## PERFORMANCE.md

- Optimizaciones.
- Presets.
- Mediciones.
- Hardware.
- Problemas conocidos.

## CHANGELOG.md

Registrar cambios relevantes.

## ROADMAP.md

Mantener el plan de desarrollo.

## PROGRESS.md

Registrar cada requisito con estados:

- Pendiente.
- En desarrollo.
- Implementado.
- Verificado.
- Bloqueado.

Distinguir implementación de verificación.

## KNOWN_ISSUES.md

Registrar problemas reales, limitaciones y funcionalidades pendientes.

## AGENTS.md

Contendrá instrucciones permanentes para futuras sesiones de Codex.

Incluir:

- Arquitectura.
- Convenciones.
- Requisitos obligatorios.
- Comandos.
- Estrategia de pruebas.
- Prohibición de eliminar funcionalidades.
- Procedimiento de continuación.
- Ubicación de documentación.
- Reglas de persistencia.
- Reglas de generación procedural.
- Criterios de aceptación.

---

# 80. PLAN DE IMPLEMENTACIÓN AUTÓNOMA

Desarrollar el proyecto incrementalmente.

No intentar crear todos los sistemas simultáneamente sin verificar sus dependencias.

## Etapa 1 — Preparación

- Inspeccionar la carpeta de trabajo.
- Verificar herramientas.
- Crear estructura.
- Configurar Vite.
- Instalar dependencias.
- Configurar pruebas.
- Crear documentación inicial.
- Crear ROADMAP.md.
- Crear PROGRESS.md.
- Crear AGENTS.md.

## Etapa 2 — Motor base

- Renderizador.
- Escena.
- GameLoop.
- Rapier.
- Cámara.
- InputManager.
- EventBus.
- ECS.
- Estados.
- AssetManager.
- ErrorManager.

Verificar que la aplicación arranque sin pantalla negra.

## Etapa 3 — Primera experiencia jugable

- Personaje.
- Movimiento.
- Animaciones.
- Cámara.
- Colisiones.
- Laberinto.
- Llaves.
- Monedas.
- Salida.
- Temporizador.
- Victoria.
- Derrota.
- Guardado inicial.

Construir una experiencia jugable completa antes de ampliar los sistemas.

Esta etapa no representa la entrega definitiva.

## Etapa 4 — Generación procedural

- DFS.
- Prim.
- División recursiva.
- Sistema híbrido.
- Semillas.
- Validación.
- Habitaciones.
- Secretos.
- Navegación.
- Pruebas exhaustivas.

## Etapa 5 — Combate

- Armas.
- Ataques.
- Defensa.
- Esquiva.
- Proyectiles.
- Daño.
- Estados.
- HP.
- MP.
- SP.
- Pociones.
- Habilidades.

## Etapa 6 — Inteligencia artificial

- Enemigos.
- Detección.
- Navegación.
- Estados.
- Coordinación.
- Rangos.
- Recompensas.
- Compañeros.
- Órdenes.

## Etapa 7 — Sistemas RPG

- Experiencia.
- Atributos.
- Inventarios.
- Economía.
- Tiendas.
- Misiones.
- Reputación.
- Logros.
- Cosméticos.

## Etapa 8 — Campaña

- Cuatro mundos.
- Cuarenta niveles.
- Ambientaciones.
- Enemigos.
- Trampas.
- Acertijos.
- Guardianes.
- Reliquias.
- Narrativa.

## Etapa 9 — Enfrentamiento definitivo

- Laberinto final.
- Dios caído.
- Transformaciones.
- Combate multidimensional.
- Despertar del protagonista.
- Cuatro finales.

## Etapa 10 — Endgame

- Repetición.
- Nueva partida+.
- Modo infinito.
- Boss Rush.
- Desafíos.
- Recompensas.

## Etapa 11 — Presentación

- Menús.
- HUD.
- Cinemáticas.
- Audio.
- Partículas.
- Postprocesamiento.
- Personalización.
- Estadísticas.
- Configuración.

## Etapa 12 — Estabilidad y entrega

- Optimización.
- Recuperación.
- Pruebas.
- Correcciones.
- Compilación.
- Documentación.
- Verificación final.

Después de cada etapa:

1. Ejecutar las verificaciones disponibles.
2. Corregir errores.
3. Actualizar PROGRESS.md.
4. Actualizar documentación.
5. Registrar decisiones.
6. Continuar con la siguiente etapa.

---

# 81. CONVENCIONES DE DESARROLLO

Utilizar nombres claros y consistentes.

Mantener las carpetas y módulos técnicos con convenciones habituales en inglés.

Los textos visibles del videojuego deberán estar en español.

Centralizar textos para facilitar traducciones futuras.

Utilizar constantes para identificadores y estados.

Evitar números mágicos.

Centralizar:

- Estadísticas.
- Daño.
- Duraciones.
- Costes.
- Probabilidades.
- Dificultad.
- Recompensas.
- Precios.
- Configuración gráfica.
- Parámetros de generación.

Utilizar archivos de configuración o datos para facilitar modificaciones sin reescribir sistemas completos.

Documentar las fórmulas relevantes.

---

# 82. REGLAS DE AUTONOMÍA

Debes trabajar directamente sobre el proyecto.

No limitarte a responder con fragmentos de código en el chat cuando tengas acceso a la carpeta de trabajo.

Debes:

- Crear archivos.
- Modificar archivos.
- Instalar dependencias permitidas.
- Ejecutar comandos.
- Revisar resultados.
- Corregir errores.
- Ejecutar pruebas.
- Actualizar documentación.

No solicitar confirmación para decisiones rutinarias.

Solicitar intervención únicamente cuando exista un bloqueo real relacionado con:

- Permisos.
- Credenciales.
- Acceso externo.
- Descargas restringidas.
- Recursos no disponibles.
- Acciones destructivas ajenas al proyecto.

No eliminar archivos del usuario que no pertenezcan al proyecto.

No sobrescribir trabajo existente sin inspeccionarlo.

No afirmar que ejecutaste comandos que no pudiste ejecutar.

---

# 83. CONTINUIDAD ENTRE SESIONES

El proyecto es suficientemente amplio como para requerir múltiples sesiones de implementación.

Por ello, mantener permanentemente:

- ROADMAP.md.
- PROGRESS.md.
- AGENTS.md.
- CHANGELOG.md.
- KNOWN_ISSUES.md.

Antes de comenzar una nueva sesión:

1. Leer AGENTS.md.
2. Leer PROGRESS.md.
3. Revisar ROADMAP.md.
4. Inspeccionar el código existente.
5. Ejecutar las verificaciones relevantes.
6. Identificar la siguiente tarea pendiente.
7. Continuar sin reconstruir innecesariamente el proyecto.

No perder decisiones anteriores.

No reemplazar sistemas funcionales por implementaciones simplificadas sin justificación.

No considerar una sesión terminada como equivalente a un proyecto terminado.

---

# 84. CRITERIOS DE ACEPTACIÓN FUNCIONAL

El proyecto solo podrá considerarse completo cuando las siguientes funcionalidades estén implementadas y verificadas, o cuando cualquier limitación inevitable se declare expresamente como pendiente.

## Motor y presentación

- Renderizado 3D funcional.
- Físicas Rapier.
- Cámara orbital híbrida.
- Colisiones inteligentes de cámara.
- Movimiento libre.
- Orientación hacia el mouse.
- Animaciones.
- Audio híbrido.
- Efectos visuales.
- Sombras adaptativas.
- Postprocesamiento.

## Campaña

- Cuatro mundos.
- Diez niveles por mundo.
- Cuarenta niveles principales.
- Cuatro guardianes.
- Cuatro reliquias.
- Capítulo final adicional.
- Dios caído.
- Cuatro finales.

## Generación procedural

- DFS.
- Prim.
- División recursiva.
- Generación híbrida.
- Semillas.
- Reproducibilidad.
- Validación.
- Secretos.
- Rutas alternativas.
- Habitaciones.
- Acertijos.
- Trampas.

## Personaje

- 100 HP base.
- Maná.
- Stamina.
- Movimiento.
- Salto.
- Carrera.
- Bloqueo.
- Esquiva.
- Experiencia.
- Ocho atributos RPG.

## Combate

- Cuerpo a cuerpo.
- Distancia.
- Magia.
- Doce armas.
- Cinco espacios de armas.
- Munición.
- Combos.
- Habilidades.
- Tres habilidades equipadas.
- Seis tipos de pociones.
- Capacidad total de cinco pociones.
- Ocho estados alterados.
- Resistencias.
- Vulnerabilidades.
- Inmunidades.

## Enemigos

- Cinco tipos normales por mundo.
- Enemigos exclusivos.
- Variantes compartidas.
- Élite.
- Campeones.
- Mini-jefes.
- Visión.
- Sonido.
- Proximidad.
- Navegación.
- Coordinación.
- Escalado.
- Recompensas.

## Compañeros

- Reclutamiento.
- Máximo de dos.
- Cuatro clases.
- IA autónoma.
- Salud independiente.
- Incapacitación.
- Reanimación.
- Progresión.
- Inventario.
- Equipamiento.
- Órdenes.

## Exploración

- Llaves.
- Monedas.
- Salidas.
- Temporizador.
- Minimap.
- Fog of war.
- Pistas.
- Trampas.
- Acertijos.
- Secretos.
- Comerciantes.
- Interacciones.

## Sistemas complementarios

- Economía.
- Tiendas.
- Misiones.
- Diálogos.
- Reputación.
- Logros.
- Cosméticos.
- Estadísticas.
- Récords.
- Tutorial.
- Configuración.

## Endgame

- Nueva partida+.
- Laberinto infinito.
- Boss Rush.
- Desafíos.
- Repetición de niveles.
- Finales alternativos.
- Recompensas exclusivas.

## Estabilidad

- Carga inteligente.
- Recursos alternativos.
- Optimización gráfica.
- Calidad adaptativa.
- Guardado local.
- Respaldo.
- Importación.
- Exportación.
- Recuperación.
- Manejo de errores.
- Pruebas.
- Documentación.
- Compilación de producción.

---

# 85. RESTRICCIONES FINALES

No realizar ninguna de las siguientes acciones:

- Entregar solamente una maqueta.
- Entregar solamente un menú.
- Entregar un videojuego bidimensional.
- Eliminar la generación procedural.
- Reducir arbitrariamente los cuarenta niveles.
- Eliminar guardianes.
- Eliminar el capítulo final.
- Eliminar finales.
- Eliminar compañeros.
- Eliminar sistemas RPG.
- Sustituir mecánicas por botones decorativos.
- Utilizar funciones vacías como implementación definitiva.
- Crear datos falsos para simular funcionalidades.
- Inventar resultados de pruebas.
- Inventar recursos descargados.
- Utilizar rutas inexistentes.
- Ocultar errores.
- Declarar completo un sistema no implementado.
- Introducir compras de armas.
- Introducir mejoras individuales de armas.
- Introducir checkpoints dentro del laberinto.
- Introducir regeneración pasiva de HP del protagonista.
- Crear múltiples partidas principales independientes.
- Sustituir localStorage por un backend obligatorio.
- Incorporar multijugador sin autorización.
- Cambiar arbitrariamente las tecnologías principales.

Las decisiones menores no especificadas deberán documentarse como valores iniciales configurables.

Si existe una contradicción entre un ejemplo y un requisito obligatorio, prevalecerá el requisito obligatorio.

---

# 86. VERIFICACIÓN Y ENTREGA FINAL

Antes de declarar terminado el proyecto:

1. Verificar dependencias.
2. Ejecutar el servidor de desarrollo.
3. Abrir el videojuego en un navegador cuando el entorno lo permita.
4. Verificar la inicialización.
5. Revisar la consola.
6. Verificar controles.
7. Verificar físicas.
8. Verificar generación procedural.
9. Verificar combate.
10. Verificar progresión.
11. Verificar guardado.
12. Verificar interfaces.
13. Ejecutar pruebas unitarias.
14. Ejecutar pruebas de integración.
15. Ejecutar pruebas End-to-End.
16. Ejecutar pruebas procedurales.
17. Ejecutar pruebas de rendimiento.
18. Ejecutar ESLint.
19. Ejecutar compilación de producción.
20. Corregir los errores encontrados.
21. Actualizar toda la documentación.
22. Presentar los resultados reales.

La entrega final deberá incluir:

- Código fuente completo.
- Estructura de carpetas.
- Dependencias.
- Recursos disponibles.
- Configuraciones.
- Documentación.
- Pruebas.
- Instrucciones de ejecución.
- Resultados de compilación.
- Resultados de pruebas.
- Funcionalidades verificadas.
- Limitaciones reales.
- Problemas pendientes, si existen.

No utilizar expresiones como “todo funciona correctamente” sin verificaciones suficientes.

---

# 87. INSTRUCCIÓN DE INICIO

Comienza ahora el desarrollo del videojuego.

Primero inspecciona el entorno y la carpeta de trabajo.

Después:

1. Crea el plan de implementación.
2. Crea los archivos de seguimiento.
3. Configura el proyecto.
4. Instala las dependencias compatibles.
5. Implementa el motor base.
6. Construye la primera experiencia tridimensional jugable.
7. Verifica que funcione.
8. Continúa progresivamente con todos los sistemas definidos.

No te detengas después de generar la estructura inicial.

No te detengas después de mostrar el menú principal.

No consideres suficiente un laberinto básico.

No reduzcas el alcance del proyecto por comodidad.

Trabaja de manera autónoma y verificable hasta completar la implementación, dentro de las capacidades y permisos disponibles.

Si alcanzas un límite de ejecución o de contexto, deja el proyecto en un estado consistente, actualiza PROGRESS.md y documenta exactamente la siguiente tarea para continuar posteriormente.

El objetivo final es construir un videojuego tridimensional de aventura, exploración, supervivencia, combate y RPG, con calidad visual profesional, arquitectura mantenible, generación procedural, cuarenta niveles principales, cuatro mundos, cuatro guardianes, un enfrentamiento definitivo, cuatro finales y contenido Endgame completo.

**Comienza la implementación real del proyecto ahora.**