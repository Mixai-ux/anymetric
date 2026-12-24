# El playbook de crecimiento de producto

Cómo encontrar la métrica que le cuesta dinero, corregirla y demostrar que la corrección funcionó. Para equipos de e-commerce y SaaS.

## Cómo usar este documento

Lea los capítulos 1 a 4 en orden, porque forman un solo proceso. Use los capítulos 5 a 9 si la IA es parte de su producto o le trae clientes. El capítulo 10 es un plan de 90 días y después viene una lista de control para imprimir.

Los recuadros «Ejemplo» usan números inventados para mostrar el método. No son resultados de clientes. Los recuadros «Datos» tienen fuente, y el número entre corchetes lleva a la lista de la última página. Revisamos todas las fuentes en diciembre de 2026.

## 1. Elija una métrica que no lo engañe

Muchos problemas de crecimiento empiezan con una métrica que parece sana mientras el negocio se debilita. Los pedidos, viajes, reservas y registros suben cuando gasta más en publicidad, aunque nadie vuelva.

**La prueba.** Hágase una pregunta sobre su métrica principal: ¿los usuarios nuevos pueden subirla solos, sin regresar nunca? Si la respuesta es sí, mide gasto y no valor.

| En lugar de | Observe |
| --- | --- |
| Pedidos por semana | Clientes con un segundo pedido en 90 días |
| Registros | Cuentas que obtuvieron un primer valor y volvieron en la segunda semana |
| Reservas | Huéspedes que reservaron otra vez en un año |
| Mensajes al asistente de IA | Personas que resolvieron una tarea con él y volvieron a usarlo |

Elija el plazo según su ciclo de compra. Noventa días sirven para cosmética, pero no para muebles.

**Mire las señales en orden.** Normalmente baja primero la satisfacción, después el uso repetido y luego sube el costo de conseguir clientes. La métrica principal se mueve al final. Si solo la mira a ella, se entera del problema cuando ya es caro.

**No confíe solo en las calificaciones.** Quien tuvo una mala experiencia suele irse en silencio. Cada mes lea las reseñas de una y dos estrellas y los casos de soporte, y compárelos con la recompra.

> **Datos.** En 2025 Google bloqueó o eliminó 292 millones de reseñas de Maps que incumplían sus reglas [7]. Una calificación es una señal para revisar, no una prueba de lealtad.

## 2. Construya un árbol de métricas

Un árbol de métricas une el trabajo diario con el dinero. Debe caber en una página.

1. **Cima** Ingresos o margen de un periodo.
2. **Segundo nivel** Compradores × pedidos por comprador × valor medio del pedido.
3. **Tercer nivel** Lo que mueve cada parte: visitas, conversión por paso, tasa de recompra, peso de los descuentos.
4. **Cuarto nivel** Lo que un equipo puede cambiar este mes: una página, un flujo, un mensaje, una regla de precio.

Cada punto del roadmap debe apuntar a una rama. Si no apunta a ninguna, es un pedido y no una prioridad.

> **Ejemplo.** Una tienda tiene 100.000 visitas al mes, 2% de conversión y un pedido medio de 50 USD. Son 2.000 pedidos y 100.000 USD. Subir la conversión a 2,2% suma 10.000 USD al mes. Subir las visitas un 10% suma lo mismo, pero hay que pagarlo de nuevo cada mes. Por eso miramos primero la conversión y la recompra, y después el tráfico.

## 3. Encuentre la fuga

Antes de mejorar un embudo, compruebe que puede verlo. Tres tipos de problema esconden las pérdidas.

**Problema de proceso: nadie responde por el total.** El onboarding es de un equipo, la pantalla de pago de otro, los ajustes de quien los tocó último. Cada uno usa sus propios nombres de eventos. Nombre a una persona responsable de todo el embudo.

**Problema de definición: una palabra, tres números.** «Usuario nuevo» puede ser una instalación, una primera apertura o un primer inicio de sesión. Elija una definición y escríbala. La diferencia con las otras se sigue como un número aparte.

**Problema técnico: los datos están en lugares distintos.** Muchas veces un servicio externo dibuja la pantalla de pago y la vista queda en su panel, no en su embudo. Envíe su propio evento cuando aparece la pantalla. Cuente el momento en que la persona la ve, no cuando carga el código.

**Después recorra el camino.** Compre en su propia tienda con un teléfono barato y una conexión lenta. Pruebe un número de tarjeta equivocado, un cupón vencido y una devolución. Anote cada punto en que dudó.

| Paso | Pregunta |
| --- | --- |
| Llegada | ¿La página responde la pregunta que trajo al visitante? |
| Catálogo y búsqueda | ¿Encuentra el artículo en dos intentos? |
| Página de producto | ¿Se ven enseguida precio, envío, stock y devoluciones? |
| Carrito y pago | ¿En qué campo o medio de pago se va más gente? |
| Después de la compra | ¿Qué razón tiene para volver? |

> **Datos.** Baymard preguntó a compradores de Estados Unidos por qué dejaron una compra. Sin contar a quienes solo miraban, el 40% culpó a los costos extra, como envío, impuestos y cargos, y el 20% a la entrega lenta [3]. Muestre pronto el precio completo.

## 4. Priorice, publique, compruebe

**Priorice.** De cada problema anote cuatro cosas: la prueba, el dinero en juego, el esfuerzo y su grado de certeza. Empiece por lo seguro y barato. Una lista larga sin pruebas es una opinión.

**Antes de construir, escriba una ficha corta.**

- Vimos: el hecho y su fuente.
- Creemos: la causa.
- Cambiaremos: una sola cosa.
- Esperamos: qué métrica se mueve, cuánto y para cuándo.
- Pararemos si: el resultado que demuestra que nos equivocamos.

**Compruebe con honestidad.**

- Registre el valor inicial antes de empezar, en la misma fuente que usará después.
- Si tiene suficientes pedidos, haga una prueba A/B. Calcule primero la muestra y no pare antes porque el gráfico se ve bien.
- Si tiene poco tráfico, compare los mismos días de la semana antes y después, y anote qué más cambió: una promoción, un feriado, una campaña.
- Vigile una métrica de protección, como devoluciones, margen o quejas. Un descuento puede subir la conversión y bajar la ganancia.

Un fracaso documentado vale más que un éxito que nadie sabe explicar.

## 5. Aparezca en las respuestas de la IA

Muchos compradores preguntan primero a un asistente y terminan la compra en un buscador, un marketplace o su sitio. El asistente influye en la elección, pero su analítica muestra una búsqueda de marca o una visita directa. Por eso conviene medir los dos lados.

> **Datos.** En el Cyber Monday de 2026, las visitas desde asistentes de IA a tiendas de Estados Unidos convirtieron un 72% más que las demás. Un año antes la diferencia era del 17% [1]. Adobe no dice qué tan grande es ese tráfico. En un estudio de Similarweb con usuarios de escritorio de Estados Unidos, el 56% de las visitas posteriores a una recomendación de IA llegó por búsqueda [2], así que en los informes parecen búsqueda normal.

**Qué corregir en el sitio**

- Primero la respuesta directa, después los detalles y la prueba.
- Un producto, un nombre, un precio, una dirección. Los asistentes repiten las páginas duplicadas y los precios viejos.
- Precio, stock, envío y devoluciones iguales en la página, en los datos estructurados y en los feeds.
- Marque solo lo que el visitante puede ver.
- Decida qué rastreadores de IA permite y escriba por qué.

**Cómo medir**

1. **Fije una lista de preguntas** De 20 a 50 que hacen compradores reales, incluidas las difíciles: la opción más barata, la comparación con un rival, el modelo anterior.
2. **Pregunte con un calendario** A varios asistentes y más de una vez, porque las respuestas varían.
3. **Anote cuatro cosas** Si lo nombraron, si pusieron enlace, si el dato era correcto y a quién más nombraron.
4. **Compare con sus datos** Búsquedas de marca, visitas directas y visitas desde asistentes en el mismo periodo.

Separe los datos incorrectos de las menciones que faltan. Un precio equivocado se corrige esta semana. Un lugar en la respuesta no se lo puede prometer nadie.

## 6. Prepárese para los agentes de compra

Los asistentes pasan de aconsejar a comprar. En octubre de 2026 Google empezó a lanzar Universal Cart en Estados Unidos. El comprador puede pagar allí o llevar el carrito al sitio de la tienda, y la tienda sigue siendo la vendedora [4].

> **Datos.** Pagar dentro de un chat todavía no es un hábito probado. Walmart dijo que las compras dentro de ChatGPT convirtieron un tercio de lo que convertían los clics hacia su sitio, y OpenAI redujo la función en marzo de 2026 [5].

**Qué significa.** La elección pasa a los asistentes más rápido que el pago. Prepare primero los datos de producto y después el pago.

**Haga primero**

- Una sola fuente de precio, stock, envío y devoluciones, actualizada en cuanto algo cambia.
- Un feed de productos completo: códigos, variantes, tallas, materiales, fotos.
- Diga para quién sirve el producto y para quién no. Los agentes lo buscan al comparar.
- Condiciones de envío y devolución en texto, no en una imagen ni en un PDF.
- Una vez al mes, pida a un asistente que encuentre su producto y lo ponga en el carrito. Anote dónde se detiene.

**Mida por separado:** errores del feed, pedidos desde asistentes, sus devoluciones y su margen.

**Sin apuro.** Fuera de Estados Unidos, es posible que todavía no pueda cobrar dentro de un asistente. Los datos limpios se pagan igual, porque el buscador, la publicidad y los marketplaces usan el mismo feed.

## 7. Mida la calidad de la IA sin teatro

Una función de IA puede tener una nota excelente y aun así fallarles a sus usuarios. La razón habitual: la calidad se mide solo en las preguntas que el sistema decidió responder.

> **Ejemplo.** Los usuarios hacen 1.000 preguntas. El asistente rechaza 400 y responde 600, de ellas 570 bien. El informe dice 95% de aciertos. Para el usuario son 570 de 1.000, es decir, 57%.

**Presente siempre tres números juntos**

- Tasa de respuesta: parte de las preguntas que recibieron respuesta.
- Precisión: parte de las respuestas correctas.
- Errores seguros: parte de las respuestas que sonaban seguras y eran falsas.

**Arme el conjunto de prueba con casos reales.** Incluya rechazos, preguntas confusas, errores de escritura y casos raros, no solo conversaciones exitosas. Fije el umbral de lanzamiento antes de construir.

**Mire cuatro capas de arriba abajo**

| Capa | Qué dice | Ejemplo de medida |
| --- | --- | --- |
| UX | ¿La persona pudo usarlo? | Tarea completada, tiempo empleado |
| PX | ¿El producto mejoró para ella? | Uso repetido, abandono |
| AiX | ¿La IA fue buena? | Tasa de respuesta, precisión, errores seguros |
| OPS | ¿Podemos pagarlo y operarlo? | Costo por tarea resuelta, tiempo de respuesta, fallos |

Si AiX sube y PX no, mejoró la prueba y no el producto.

> **Datos.** LangChain encuestó a 1.340 personas que construyen agentes. La calidad fue el obstáculo más mencionado para lanzar, con un 32%. El 89% puede ver qué hace su agente, pero solo el 52% lo prueba con ejemplos preparados [6].

## 8. Construya agentes que terminen el trabajo

Un modelo de lenguaje solo no puede reservar, reembolsar ni actualizar nada. Lo que hace funcionar a un agente es el sistema que rodea al modelo, a menudo llamado harness. Los equipos discuten qué modelo comprar, mientras muchos fallos vienen de ese sistema.

> **Datos.** Gartner espera que más del 40% de los proyectos con agentes se cancelen antes de que termine 2027, por costos, valor poco claro y control de riesgos débil [9]. Es un pronóstico de junio de 2025, no una medición.

**Qué necesita ese sistema**

- Una tarea clara y una definición de cuándo está terminada.
- Herramientas con los permisos mínimos que alcancen.
- El contexto correcto: lo que el agente necesita en este paso y nada más.
- Memoria de lo que ya hizo.
- Comprobaciones después de cada paso, hechas con código cuando sea posible.
- Una persona que apruebe todo lo caro o imposible de deshacer.
- Un registro que se pueda leer cuando algo sale mal.

**Ejemplo: agente del correo.** La primera versión lee mensajes y prepara borradores. Una persona los envía. Cuando la mayoría sale sin cambios, deje que envíe solo el tipo más simple. Agregue el siguiente tipo cuando el primero sea estable.

**Ejemplo: vigía de métricas.** Cada mañana el agente compara las métricas clave con el rango habitual de ese día de la semana. Si una se sale, revisa versiones, campañas y cambios en la medición, y escribe una nota corta con enlaces. No cambia nada. Decide una persona.

**Antes de automatizar, pregunte**

1. **¿El proceso es estable?** Automatizar el caos da un caos más rápido.
2. **¿Podemos comprobar el resultado?** Si no, mantenga a una persona en el proceso.
3. **¿Cuánto cuesta un error?** Empiece donde sea barato.
4. **¿Cuánto cuesta una tarea hoy?** Necesitará ese número en el próximo capítulo.

## 9. Sepa cuánto cuesta la IA

El precio de una consulta parece diminuto. El costo real incluye respuestas fallidas, intentos repetidos y personas que las corrigen.

> **Datos.** El 98% de los equipos de la encuesta de la FinOps Foundation ya gestiona el gasto en IA. Dos años antes era el 31% [8].

**Calcule el costo de una tarea terminada.** Sume lo que paga por modelos y herramientas, el tiempo de revisión y el costo de pasar casos a personas. Divida por las tareas bien resueltas.

> **Ejemplo.** 1.000 preguntas cuestan 0,05 USD cada una en modelo: 50 USD. El asistente resuelve 570. Las otras 430 pasan a personas por 4 USD cada una: 1.720 USD. El total es 1.770 USD y el modelo es menos del 3%. Resolver 100 preguntas más ahorra 400 USD. Un modelo a mitad de precio ahorra 25 USD.

**Reglas para controlar la cuenta**

- Use el modelo más barato que apruebe su prueba, y repita la prueba cada vez que lo cambie.
- Ponga un límite por tarea y por mes, con un aviso antes de llegar.
- Cada función de IA tiene un responsable del costo y del resultado a la vez.
- Escriba en qué caso apagará la función.

## 10. Los primeros 90 días

| Semanas | Trabajo | Resultado |
| --- | --- | --- |
| 1 a 2 | Acordar métrica y definiciones, revisar la medición, recorrer el camino | Valores iniciales y lista priorizada de problemas |
| 3 a 4 | Corregir lo barato y seguro | Primeros cambios publicados |
| 5 a 8 | Dos o tres cambios mayores, cada uno con su ficha | Resultados comprobados, fracasos incluidos |
| 9 a 10 | Recompra, datos de producto y visibilidad en IA | Segunda vuelta en marcha |
| 11 a 12 | Revisar el árbol, quitar lo que no funciona | Plan del próximo trimestre |

Haga una reunión corta por semana con tres preguntas: qué se movió, qué aprendimos, qué dejamos de hacer.

## Lista de control

- Los usuarios nuevos no pueden subir solos nuestra métrica principal.
- Cada métrica tiene una definición escrita y un responsable.
- El embudo se ve en un solo lugar, de la llegada a la recompra.
- Este mes compramos en nuestra tienda con un teléfono.
- Cada punto del roadmap apunta a una rama del árbol de métricas.
- Cada cambio tiene valor inicial, resultado esperado y regla para parar.
- Precio, stock y envío coinciden en la página, el marcado y los feeds.
- Hacemos las mismas preguntas a los asistentes de IA con un calendario.
- Un asistente encuentra nuestro producto, su precio y sus condiciones de envío.
- Informamos la calidad de la IA junto con la tasa de respuesta.
- Sabemos cuánto cuesta una tarea de IA resuelta.
- Un agente no puede gastar dinero ni borrar datos sin una persona.

## ¿Quiere una segunda opinión?

Envíenos una métrica que quiera mover. Un product manager sénior responde gratis en 48 horas con un análisis directo: anymetric.ai/es

## Fuentes y límites

Todas las fuentes se revisaron en diciembre de 2026. La mayoría de los datos son de Estados Unidos, así que en su mercado los números serán otros. Adobe, Similarweb, LangChain y Baymard venden productos o servicios sobre los temas que estudian.

[[SOURCES]]
