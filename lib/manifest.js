// ============================================================
//  lib/manifest.js — Datos editables de Peluquería Isa
//  Para editar: abre este archivo con el Bloc de notas.
//  Cambia solo los valores entre comillas " ".
//  No borres comas, llaves { } ni corchetes [ ].
//  Cuando termines: guarda con Ctrl+S.
// ============================================================

window.__PELISA__ = {

  brand: {
    name:       "Peluquería Isa",
    tagline:    "27 años cuidando de tu pelo.",
    since:      1998,
    phone:      "+34 699 14 15 22",
    phonePlain: "34699141522",
    address: {
      street:   "Calle Feria 10",
      town:     "El Saucejo",
      province: "Sevilla",
      cp:       "41660"
    },
    schedule: {
      days:  "Martes a sábado",
      hours: "08:00 → 15:00",
      note:  "Cita previa obligatoria"
    },
    waMessage: "Hola Isa, quería pedir cita."
  },

  services: [
    {
      id:          "corte",
      name:        "Corte",
      subtitle:    "A tu medida, como siempre.",
      description: "Corte clásico o con las últimas tendencias, según lo que te pida el día. Isa sabe lo que te queda antes de que tú lo sepas.",
      accent:      "#D4A5A5"
    },
    {
      id:          "tinte",
      name:        "Tinte",
      subtitle:    "Tu color, con mimo.",
      description: "Tinte completo con productos de calidad y el tiempo que hace falta. Sin prisas, con resultado.",
      accent:      "#B07878"
    },
    {
      id:          "mechas",
      name:        "Mechas",
      subtitle:    "Luz natural en cada mechón.",
      description: "Mechas clásicas, balayage o lo que mejor te siente. Para que el sol entre aunque no haya salido.",
      accent:      "#C4896A"
    },
    {
      id:          "permanente",
      name:        "Permanente",
      subtitle:    "Rizo bonito, de los de antes.",
      description: "Permanente con técnica de siempre y resultado que dura. Para las que lo llevan toda la vida y para las que se animan por primera vez.",
      accent:      "#D4A5A5"
    },
    {
      id:          "alisado",
      name:        "Alisado",
      subtitle:    "Liso y sedoso, sin pelear.",
      description: "Alisado profesional para dominar el pelo en cualquier época del año. Especialmente en verano.",
      accent:      "#B07878"
    },
    {
      id:          "tratamientos",
      name:        "Tratamientos",
      subtitle:    "Tu pelo, por dentro y por fuera.",
      description: "Hidratación, nutrición y reparación. Para el pelo que necesita un descanso o simplemente un extra de cuidado.",
      accent:      "#C4896A"
    },
    {
      id:          "peinado",
      name:        "Peinado",
      subtitle:    "Para el día grande y para el de siempre.",
      description: "Peinados de boda, comunión, bautizo o cualquier ocasión que lo pida. También para el sábado que te apetece salir guapa.",
      accent:      "#D4A5A5"
    },
    {
      id:          "recogido",
      name:        "Recogido",
      subtitle:    "Arriba y bien puesto.",
      description: "Recogidos clásicos o modernos, con el cuidado que merece ese día especial.",
      accent:      "#B07878"
    }
  ],

  timeline: [
    {
      year:  "1998",
      label: "Isa abre las puertas por primera vez.",
      icon:  "scissors"
    },
    {
      year:  "Los primeros años",
      label: "Las primeras clientas de siempre.",
      icon:  "heart"
    },
    {
      year:  "Más de una década",
      label: "El boca a boca hace el resto.",
      icon:  "chat"
    },
    {
      year:  "Hoy",
      label: "27 años. El mismo cuidado.",
      icon:  "star"
    }
  ],

  gallery: [
    { src: "assets/img/gallery-01.jpg", alt: "Corte de pelo recién terminado con luz natural" },
    { src: "assets/img/gallery-02.jpg", alt: "Detalle de mechas con reflejos suaves" },
    { src: "assets/img/gallery-03.jpg", alt: "Tijeras profesionales de peluquería" },
    { src: "assets/img/gallery-04.jpg", alt: "Interior del salón por la mañana" },
    { src: "assets/img/gallery-05.jpg", alt: "Manos trabajando en un tinte" },
    { src: "assets/img/gallery-06.jpg", alt: "Peines y herramientas sobre el mostrador" },
    { src: "assets/img/gallery-07.jpg", alt: "Espejo de peluquería clásico" },
    { src: "assets/img/gallery-08.jpg", alt: "Color en mechones, resultado final" },
    { src: "assets/img/gallery-09.jpg", alt: "Taza de café en el mostrador del salón" },
    { src: "assets/img/gallery-10.jpg", alt: "Bucles suaves después de una permanente" },
    { src: "assets/img/gallery-11.jpg", alt: "Productos de peluquería sobre el lavabo" },
    { src: "assets/img/gallery-12.jpg", alt: "Recogido elegante terminado" },
    { src: "assets/img/gallery-13.jpg", alt: "Detalle de cepillo redondo profesional" },
    { src: "assets/img/gallery-14.jpg", alt: "Luz de mañana entrando por la ventana" },
    { src: "assets/img/gallery-15.jpg", alt: "Pelo liso y brillante tras el alisado" },
    { src: "assets/img/gallery-16.jpg", alt: "Detalle de champú y tratamiento capilar" }
  ]

};
