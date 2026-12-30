---
translationOf: "opinnate"
title: "Convertimos 152 firewalls en un mapa que responde preguntas"
seoTitle: "Opinnate: caso de estudio UX de seguridad de redes"
description: "Así rediseñamos la topología de red de Opinnate: 152 firewalls agrupados en 11 zonas legibles, tres niveles de zoom y respuestas en palabras simples."
client: "Opinnate"
summary: "Rediseñamos la vista de topología de red de Opinnate, una plataforma europea para gestionar políticas de firewall. 152 dispositivos ahora se leen como 11 zonas, y las tres preguntas que de verdad hacen los equipos de seguridad son la puerta de entrada."
industry: "Seguridad de redes"
services: ["Diseño de producto", "Entrevistas con usuarios", "Encuesta a clientes", "Investigación de competidores", "Visualización de datos", "Diseño de interacción"]
metrics:
  - value: "152"
    label: "firewalls en un solo mapa legible"
  - value: "11"
    label: "zonas que los agrupan a todos"
  - value: "3"
    label: "niveles de zoom: sitio, zona y nodo"
cover: "../../assets/work/opinnate/cover.webp"
coverAlt: "Topología de red de Opinnate con once zonas dibujadas como círculos numerados, delante de una segunda pantalla que traza un camino permitido"
theme: 'zones'
signature:
  heading: "152 dispositivos. 11 zonas. Una respuesta."
  text: "Los ingenieros de seguridad nunca hablaban de 152 firewalls. Hablaban de la DMZ, del core, de la extranet. Por eso dejamos de ajustar el dibujo y cambiamos lo que significa cada punto del mapa."
story:
  heading: "De toda la red a una sola regla"
  frame: "desktop"
  steps:
    - title: "Empieza por los sitios"
      text: "La vista más amplia muestra cuatro sitios y de qué está hecho cada uno. Cada ficha es un dispositivo real con su fabricante, así que toda la red entra en una mirada."
      src: "../../assets/work/opinnate/step-sites.webp"
      alt: "Topología de Opinnate agrupada por sitio, con cuatro bloques de fichas de fabricantes y su cantidad de dispositivos"
    - title: "Acércate a las zonas"
      text: "Cada zona es un círculo con su cantidad de dispositivos. Las líneas llevan el número de conexiones, y las alertas de adentro suben al borde del círculo."
      src: "../../assets/work/opinnate/step-zones.webp"
      alt: "Topología de Opinnate agrupada por zona, con once círculos numerados unidos por líneas y alertas en rojo"
    - title: "Llega al dispositivo"
      text: "Recién ahora aparecen los firewalls uno por uno, con fabricante, zona, cantidad de reglas y riesgo. El detalle nunca se quitó. Espera a que alguien lo pida."
      src: "../../assets/work/opinnate/step-nodes.webp"
      alt: "Topología de Opinnate a nivel de nodo, con seis firewalls y una tarjeta con fabricante, zona, reglas y riesgo"
    - title: "Obtén el veredicto"
      text: "Rule Check ilumina el camino y dice el resultado con palabras: permitido, cuatro saltos, de punta a punta. Todo lo que no está en el camino se atenúa."
      src: "../../assets/work/opinnate/step-verdict.webp"
      alt: "Verificación de reglas de Opinnate con un camino verde que cruza la red y un resultado permitido de cuatro saltos"
gallery:
  - src: "../../assets/work/opinnate/camino.webp"
    alt: "Detalle de una verificación de reglas de Opinnate, con el camino en verde y el veredicto debajo"
  - src: "../../assets/work/opinnate/sitios.webp"
    alt: "Detalle de los cuatro sitios de Opinnate, cada uno formado por pequeñas fichas de fabricantes"
  - src: "../../assets/work/opinnate/nodos.webp"
    alt: "Detalle de seis firewalls de Opinnate con uno seleccionado y sus datos abiertos"
year: 2026
order: 3
---

## Resumen

Opinnate es una empresa europea de seguridad de redes. Su plataforma gestiona las políticas de firewall de grandes organizaciones que usan equipos de varios fabricantes a la vez. La topología tiene que ser su mapa de todo eso.

Con una red de demostración, el mapa se veía bien. Con un cliente real, más de 150 dispositivos y sus conexiones se convertían en etiquetas encimadas y líneas cruzadas. Rediseñamos la experiencia para que funcione a esa escala.

## El desafío

Quienes abren esta pantalla son administradores de firewall en medio de un cambio y analistas en medio de un incidente. Es el peor momento para leer mal un diagrama.

También era un problema sin resolver en toda la categoría. Estudiamos los principales productos del mercado y encontramos la misma falla en todos: un gráfico de red que funciona en una demo y deja de informar después de unas pocas decenas de dispositivos.

## Qué hicimos

Entrevistamos uno por uno a usuarios de Opinnate e hicimos una encuesta con los clientes de la empresa. Dos cosas se repitieron siempre. Nadie abre el mapa para pasear, todos llegan con una pregunta. Y piensan en zonas, no en dispositivos. Eso nos dio la dirección:

- **Un zoom que cambia el significado.** Sitios, luego zonas, luego dispositivos. Cada nivel muestra lo que sirve a esa distancia y nada más.
- **Primero las preguntas.** Find IP, Find Path y Rule Check salieron de un menú escondido y pasaron a la parte superior de la pantalla.
- **Alertas que suben.** Un problema en un dispositivo se ve desde la zona que lo contiene.
- **Un resultado en palabras.** El camino se dibuja y el veredicto se escribe al lado.

También evaluamos mejorar el orden automático del gráfico y pedir un filtro antes de dibujar. Lo primero solo demora el colapso. Lo segundo elimina el mapa.

## Resultados

La topología pasó de ser una imagen que empeoraba con cada dispositivo nuevo a ser una herramienta legible a cualquier escala. Los datos y el motor son los mismos. Lo que cambió es lo que significa cada forma en cada nivel.

Parte de los clientes que respondieron la encuesta se sumó además a un panel asesor, así que el equipo de producto tiene usuarios reales con quienes probar las próximas decisiones.
