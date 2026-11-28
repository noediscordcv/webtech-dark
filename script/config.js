window.NLX_CONFIG = {
  // Add the WhatsApp number with its country code and digits only.
  whatsappNumber: "",
  // The assistant answers only from this editable, reviewed information.
  knowledgeBase: [
    {
      service: "prestamos",
      questions: [
        {
          question: "¿Qué requisitos necesito?",
          keywords: "documentos solicitud requisitos préstamo prestamo",
          answer: "Los requisitos dependen de la alternativa disponible y de tu situación. Un asesor te confirmará qué información aplica. No envíes documentos sensibles por este formulario."
        },
        {
          question: "¿Qué tasa, monto o tiempo de desembolso ofrecen?",
          keywords: "tasa tasas interés interes monto desembolso aprobación aprobacion",
          answer: "Las tasas, los montos, la aprobación y los tiempos de desembolso requieren revisión individual. Un asesor puede orientarte con información verificada para tu caso."
        }
      ]
    },
    {
      service: "crece-negocios",
      questions: [
        {
          question: "¿Cómo funciona el diagnóstico?",
          keywords: "diagnóstico diagnostico negocio presencia ventas clientes",
          answer: "El diagnóstico pregunta por tu presencia digital, tus canales de venta y la captación de clientes. Después muestra recomendaciones iniciales y puedes solicitar asesoría."
        }
      ]
    },
    {
      service: "paginas-web",
      questions: [
        {
          question: "¿Qué tipos de sitios puedo solicitar?",
          keywords: "página pagina web sitio landing corporativo catálogo catalogo tienda cotización cotizacion precio",
          answer: "Puedes consultar por una landing page, un sitio corporativo, un catálogo digital o una tienda en línea. La cotización y el calendario se confirman después de revisar el alcance."
        }
      ]
    },
    {
      service: "otros-servicios",
      questions: [
        {
          question: "¿Qué proyectos a medida atienden?",
          keywords: "automatización automatizacion integración integracion proyecto medida",
          answer: "Puedes iniciar una consulta sobre automatización, integraciones y otros proyectos digitales a medida. Describe el resultado que buscas para que un asesor pueda revisar tu solicitud."
        }
      ]
    }
  ]
};
