(function () {
  "use strict";

  const config = window.NLX_CONFIG || {};
  const app = document.getElementById("app");
  const services = {
    prestamos: {
      name: "Préstamos",
      eyebrow: "Orientación financiera",
      intro: "Conoce los requisitos y las etapas generales de una consulta de préstamo. Un asesor puede orientarte sobre la información disponible para tu caso.",
      description: "Te ayudamos a entender cómo preparar tu consulta y a identificar el canal de atención indicado. La aprobación, las tasas, los montos y los tiempos de desembolso dependen de condiciones que debe confirmar un asesor; no ofrecemos garantías ni condiciones financieras no verificadas.",
      steps: ["Cuéntanos el motivo de tu consulta.", "Un asesor revisará la información inicial y te orientará sobre los requisitos disponibles.", "Continúa la conversación por el canal de atención indicado."],
      faqs: [
        ["¿Qué requisitos necesito?", "Los requisitos dependen de la alternativa disponible y de tu situación. Un asesor te confirmará qué información aplica; no envíes documentos sensibles en este formulario."],
        ["¿Cuál es la tasa o el monto que puedo obtener?", "Las tasas y los montos no están publicados ni confirmados aquí. Solicita orientación a un asesor para recibir información verificada."],
        ["¿Cuándo se aprueba o se desembolsa?", "La aprobación y el desembolso requieren revisión individual. Este sitio no puede confirmar ni garantizar una decisión o un plazo."]
      ]
    },
    "crece-negocios": {
      name: "Crece Negocios",
      eyebrow: "Diagnóstico comercial",
      intro: "Responde tres preguntas breves sobre tu presencia digital, tus canales de venta y la captación de clientes.",
      description: "Identifica oportunidades prácticas para mejorar cómo te encuentran, cómo vendes y cómo conviertes el interés en consultas.",
      steps: ["Completa el diagnóstico breve.", "Revisa recomendaciones iniciales según tus respuestas.", "Si lo deseas, comparte tu contacto para solicitar asesoría."],
      faqs: [
        ["¿Cuánto dura el diagnóstico?", "Solo necesitas responder tres preguntas sobre tu negocio. No solicitamos datos de clientes ni información financiera."],
        ["¿Las recomendaciones tienen costo?", "El diagnóstico inicial es una orientación general. Un asesor puede conversar contigo sobre el alcance de una asesoría."],
        ["¿Puedo solicitar ayuda después?", "Sí. Puedes enviar una consulta de asesoría con el resumen de tus respuestas."]
      ]
    },
    "paginas-web": {
      name: "Páginas web",
      eyebrow: "Tu negocio en línea",
      intro: "Cuéntanos qué necesitas crear y prepararemos una cotización inicial según el objetivo, las funciones y el plazo que tienes en mente.",
      description: "Elige entre una landing page, un sitio corporativo, un catálogo digital o una tienda en línea. El alcance y la cotización se confirman después de revisar tu proyecto.",
      steps: ["Elige el tipo de sitio que te interesa.", "Describe el objetivo, las funciones necesarias y el plazo estimado.", "Un asesor revisará el alcance para conversar sobre una cotización."],
      faqs: [
        ["¿Qué incluye la cotización?", "La propuesta se prepara según el tipo de sitio, las funciones y el alcance que compartas. No publicamos precios ni plazos estándar."],
        ["¿Puedo pedir una tienda en línea?", "Sí. Selecciona tienda en línea y describe las funciones que necesitas para que podamos valorar el alcance."],
        ["¿El plazo que indique es una fecha confirmada?", "No. El plazo del formulario expresa tu estimación; la disponibilidad y el calendario se confirman al revisar el proyecto."]
      ]
    },
    "otros-servicios": {
      name: "Otros servicios",
      eyebrow: "Proyectos a medida",
      intro: "¿Necesitas automatización, integraciones o una solución diferente? Cuéntanos qué quieres resolver y qué resultado buscas.",
      description: "Revisamos cada proyecto a medida para entender el reto, el resultado esperado y el siguiente paso más útil.",
      steps: ["Describe el proyecto y el problema que quieres resolver.", "Indica el resultado que esperas conseguir.", "Un asesor revisará tu solicitud y se pondrá en contacto."],
      faqs: [
        ["¿Qué proyectos puedo proponer?", "Puedes consultar por automatización, integraciones y otras soluciones digitales a medida."],
        ["¿Puedo pedir una integración con mis herramientas?", "Sí. Describe las herramientas y el resultado que esperas. No compartas contraseñas, tokens ni datos de acceso."],
        ["¿Me darán un presupuesto de inmediato?", "Primero revisamos el alcance. Una cotización o calendario solo se confirma después de conversar sobre el proyecto."]
      ]
    }
  };
  const serviceIds = Object.keys(services);
  let currentDiagnosis = {};
  let submitKey = "";
  let submitting = false;

  const esc = (value) => String(value == null ? "" : value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const serviceHref = (id) => `#/servicios/${encodeURIComponent(id)}`;
  const requestHref = (id) => `#/solicitar?servicio=${encodeURIComponent(id)}`;

  function buttonLink(href, text, secondary) {
    return `<a class="button ${secondary ? "button-outline" : "button-dark"}" href="${href}">${esc(text)} <span aria-hidden="true">↗</span></a>`;
  }

  function serviceCards() {
    return serviceIds.map((id, index) => {
      const service = services[id];
      return `<article class="service-card">
        <span class="card-number">0${index + 1}</span>
        <p class="eyebrow">${esc(service.eyebrow)}</p>
        <h3>${esc(service.name)}</h3>
        <p>${esc(service.intro)}</p>
        <a class="text-link" href="${serviceHref(id)}">Conocer el servicio <span aria-hidden="true">↗</span></a>
      </article>`;
    }).join("");
  }

  function homePage() {
    return `<section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> ASESORÍA Y SOLUCIONES PARA EMPRENDEDORES</p>
          <h1>Impulsa tu negocio <span>con NLX Brand</span></h1>
          <p class="hero-description">Orientación cercana para dar el siguiente paso: financiamiento, crecimiento comercial y soluciones digitales pensadas para tu negocio.</p>
          <div class="button-row">${buttonLink("#/servicios", "Explorar servicios")}${buttonLink("#/asesoria", "Hablar con un asesor", true)}</div>
          <p class="hero-note"><span aria-hidden="true">✳</span> Un buen siguiente paso empieza con una conversación.</p>
        </div>
        <div class="hero-art" aria-label="NLX Brand acompaña el crecimiento de tu negocio">
          <div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
          <div class="art-center"><span class="brand-mark art-mark">N</span><strong>Tu negocio.<br>Tu próximo paso.</strong><span>NLX BRAND · ENTERPRISE</span></div>
          <span class="art-tag tag-top">IDEAS QUE AVANZAN</span><span class="art-tag tag-bottom">HECHO PARA CRECER ↗</span>
        </div>
      </div>
    </section>
    <section class="section services-section" id="servicios">
      <div class="container">
        <div class="section-heading"><div><p class="eyebrow">SOLUCIONES PARA CADA ETAPA</p><h2>¿Qué te gustaría hacer crecer?</h2></div><a class="text-link" href="#/servicios">Ver todos los servicios <span aria-hidden="true">↗</span></a></div>
        <div class="service-grid">${serviceCards()}</div>
      </div>
    </section>
    <section class="section process-section">
      <div class="container process-grid">
        <div><p class="eyebrow">SENCILLO, CLARO Y PERSONAL</p><h2>Del primer paso a un plan de acción.</h2><p class="muted">Cuéntanos qué necesitas. Te ayudamos a encontrar el servicio adecuado y a definir cómo seguir.</p></div>
        <ol class="process-list"><li><span>01</span><div><h3>Elige tu camino</h3><p>Explora los servicios o conversa con el asistente.</p></div></li><li><span>02</span><div><h3>Cuéntanos lo esencial</h3><p>Comparte solo la información necesaria para atenderte.</p></div></li><li><span>03</span><div><h3>Conversemos</h3><p>Un asesor revisa tu consulta y acuerda el siguiente paso.</p></div></li></ol>
      </div>
    </section>
    <section class="cta-band"><div class="container cta-band-inner"><div><p class="eyebrow">¿NO SABES POR DÓNDE EMPEZAR?</p><h2>Encuentra el servicio adecuado para ti.</h2></div>${buttonLink("#/asistente", "Hablar con el asistente")}</div></section>`;
  }

  function serviceDirectory() {
    return `<section class="page-hero"><div class="container"><p class="eyebrow">SERVICIOS NLX BRAND</p><h1>Soluciones para <span>hacer avanzar tu negocio.</span></h1><p class="hero-description">Explora cada servicio y encuentra el tipo de apoyo que necesitas.</p></div></section><section class="section"><div class="container service-grid">${serviceCards()}</div></section><section class="section slim-section"><div class="container contact-strip"><div><p class="eyebrow">¿NECESITAS ORIENTACIÓN?</p><h2>Te ayudamos a elegir.</h2></div>${buttonLink("#/asistente", "Encontrar mi servicio", true)}</div></section>`;
  }

  function faqMarkup(faqs) {
    return faqs.map(([question, answer]) => `<details class="faq-item"><summary>${esc(question)}<span aria-hidden="true">+</span></summary><p>${esc(answer)}</p></details>`).join("");
  }

  function field(name, label, type, placeholder, required) {
    const requiredAttr = required ? "required" : "";
    return `<label class="field" for="field-${name}"><span>${esc(label)}${required ? ' <span class="required-mark" aria-hidden="true">*</span>' : ""}</span><input id="field-${name}" name="${name}" type="${type || "text"}" ${requiredAttr} maxlength="${name === "contact" ? "120" : "600"}" autocomplete="${name === "name" ? "name" : name === "contact" ? "email" : "off"}" placeholder="${esc(placeholder || "")}"></label>`;
  }

  function selectField(name, label, options, required) {
    return `<label class="field" for="field-${name}"><span>${esc(label)}${required ? ' <span class="required-mark" aria-hidden="true">*</span>' : ""}</span><select id="field-${name}" name="${name}" ${required ? "required" : ""}><option value="">Selecciona una opción</option>${options.map(([value, text]) => `<option value="${esc(value)}">${esc(text)}</option>`).join("")}</select></label>`;
  }

  function textareaField(name, label, placeholder, required) {
    return `<label class="field" for="field-${name}"><span>${esc(label)}${required ? ' <span class="required-mark" aria-hidden="true">*</span>' : ""}</span><textarea id="field-${name}" name="${name}" maxlength="1200" rows="4" ${required ? "required" : ""} placeholder="${esc(placeholder || "")}"></textarea></label>`;
  }

  function serviceForm(id) {
    let extra = "";
    if (id === "prestamos") extra = textareaField("motive", "¿Cuál es el motivo de tu consulta?", "Por ejemplo: quisiera conocer los requisitos y las etapas de atención.", true);
    if (id === "crece-negocios") extra = `<div class="diagnosis-fields">
      ${selectField("presence", "¿Cómo es hoy tu presencia digital?", [["none", "Aún no tengo presencia digital"], ["basic", "Tengo una presencia básica o desactualizada"], ["active", "Tengo perfiles o una página activos"]], true)}
      ${selectField("salesChannel", "¿Por dónde vendes actualmente?", [["none", "Todavía no tengo un canal definido"], ["social", "Redes sociales o WhatsApp"], ["web", "Sitio web o tienda en línea"], ["mixed", "Varios canales"]], true)}
      ${selectField("leadCapture", "¿Cómo llegan nuevos clientes?", [["none", "Aún no tengo una forma clara de captarlos"], ["referrals", "Principalmente por recomendaciones"], ["digital", "Por canales digitales"], ["mixed", "Por varios medios"]], true)}
      <button class="button button-outline diagnosis-button" type="button">Ver mis recomendaciones</button>
      <div class="recommendations" id="recommendations" hidden aria-live="polite"></div>
    </div>`;
    if (id === "paginas-web") extra = `${selectField("websiteType", "¿Qué tipo de sitio necesitas?", [["landing", "Landing page"], ["corporate", "Sitio corporativo"], ["catalog", "Catálogo digital"], ["store", "Tienda en línea"]], true)}${textareaField("objective", "¿Qué objetivo quieres lograr?", "Cuéntanos qué debería conseguir tu sitio.", true)}${textareaField("features", "¿Qué funciones necesitas?", "Por ejemplo: formulario, catálogo, reservas o pagos.", true)}${selectField("deadline", "¿Qué plazo tienes en mente?", [["flexible", "Flexible"], ["month", "En el próximo mes"], ["quarter", "En los próximos 3 meses"], ["specific", "Tengo una fecha estimada"]], true)}`;
    if (id === "otros-servicios") extra = `${textareaField("projectDescription", "Describe tu proyecto", "¿Qué problema o necesidad quieres resolver?", true)}${textareaField("expectedOutcome", "¿Qué resultado esperas?", "¿Cómo sería una solución útil para tu negocio?", true)}`;
    return `<form class="inquiry-form" data-service-form="${esc(id)}" novalidate>
      <div class="form-intro"><p class="eyebrow">INICIA TU CONSULTA</p><h3>Cuéntanos cómo podemos ayudarte.</h3><p>Usaremos estos datos solo para atender esta solicitud. No compartas contraseñas ni información financiera sensible.</p></div>
      <div class="form-fields">${field("name", "Tu nombre", "text", "Nombre y apellido", true)}${field("contact", "Correo o teléfono de contacto", "text", "¿Cómo podemos contactarte?", true)}${extra}
      <label class="honeypot" aria-hidden="true">Deja este campo vacío<input name="website" tabindex="-1" autocomplete="off"></label>
      <p class="form-status" role="status" aria-live="polite"></p>
      <button class="button button-dark submit-button" type="submit"><span data-submit-label>Enviar consulta</span><span aria-hidden="true">↗</span></button>
      <a class="text-link form-whatsapp" href="#/asesoria?servicio=${encodeURIComponent(id)}">Prefiero revisar un mensaje para WhatsApp <span aria-hidden="true">↗</span></a>
      </div></form>`;
  }

  function servicePage(id) {
    const service = services[id];
    if (!service) return notFound();
    const steps = service.steps.map((step, index) => `<li><span>0${index + 1}</span><p>${esc(step)}</p></li>`).join("");
    return `<section class="page-hero service-hero"><div class="container"><a class="back-link" href="#/servicios">← Todos los servicios</a><p class="eyebrow">${esc(service.eyebrow)}</p><h1>${esc(service.name)} <span>para tu negocio.</span></h1><p class="hero-description">${esc(service.intro)}</p>${buttonLink(requestHref(id), "Iniciar mi consulta")}</div></section>
    <section class="section"><div class="container detail-grid"><div class="detail-copy"><p class="eyebrow">CÓMO PODEMOS AYUDAR</p><h2>Un siguiente paso claro, a tu medida.</h2><p class="muted">${esc(service.description)}</p></div><ol class="steps-list">${steps}</ol></div></section>
    ${id === "crece-negocios" ? `<section class="section diagnosis-section"><div class="container narrow-container"><p class="eyebrow">UN PUNTO DE PARTIDA</p><h2>Haz un diagnóstico breve de tu negocio.</h2><p class="muted">Tus respuestas se usan para ofrecer recomendaciones iniciales y preparar tu solicitud de asesoría.</p></div></section>` : ""}
    <section class="section form-section" id="main-form"><div class="container form-layout">${serviceForm(id)}<aside class="form-aside"><p class="eyebrow">EL PROCESO</p><h3>Lo esencial, sin complicaciones.</h3><p>Comparte solo lo necesario. Un asesor revisará tu solicitud y te orientará sobre el siguiente paso.</p><div class="aside-note"><span aria-hidden="true">✳</span><p>Este formulario no garantiza la aprobación de un préstamo, precios, disponibilidad ni plazos de entrega.</p></div></aside></div></section>
    <section class="section faq-section"><div class="container faq-layout"><div><p class="eyebrow">PREGUNTAS FRECUENTES</p><h2>Resolvamos tus dudas.</h2></div><div>${faqMarkup(service.faqs)}</div></div></section>`;
  }

  function recommendations(answers) {
    const items = [];
    if (answers.presence === "none") items.push("Empieza con una presencia digital básica que explique qué ofreces y cómo contactarte.");
    if (answers.presence === "basic") items.push("Revisa si tu información de contacto, oferta y horarios están actualizados en tus canales digitales.");
    if (answers.salesChannel === "none") items.push("Elige un canal de venta que puedas mantener de forma constante y que se adapte a tus clientes.");
    if (answers.salesChannel === "social") items.push("Conecta tus redes y WhatsApp con un camino sencillo para consultar o comprar.");
    if (answers.salesChannel === "web") items.push("Facilita que las personas encuentren tu oferta y den el siguiente paso desde tu sitio.");
    if (answers.leadCapture === "none") items.push("Prueba una llamada a la acción clara y un medio de contacto fácil de encontrar.");
    if (answers.leadCapture === "referrals") items.push("Complementa las recomendaciones con una forma digital de registrar nuevas consultas.");
    if (!items.length) items.push("Mantén consistentes tus canales y mide qué medios te generan consultas para decidir dónde enfocar el esfuerzo.");
    return items;
  }

  function assistantPage(selectedService) {
    const options = serviceIds.map((id) => `<option value="${esc(id)}" ${id === selectedService ? "selected" : ""}>${esc(services[id].name)}</option>`).join("");
    return `<section class="page-hero compact-hero"><div class="container"><p class="eyebrow">ASISTENTE NLX BRAND</p><h1>Encuentra tu <span>siguiente paso.</span></h1><p class="hero-description">Te orientamos con información general de nuestros servicios. Si tu pregunta requiere atención personalizada, te ayudamos a contactar con un asesor.</p></div></section>
    <section class="section assistant-section"><div class="container assistant-layout"><div class="assistant-panel">
      <div class="assistant-head"><span class="assistant-avatar" aria-hidden="true">N</span><div><strong>Asistente NLX</strong><span>Orientación sobre servicios</span></div><span class="online-indicator">Disponible</span></div>
      <div class="chat-messages" id="chat-messages" aria-live="polite"><div class="chat-bubble bot-bubble">¡Hola! Puedo ayudarte a encontrar el servicio adecuado. ¿Qué te gustaría resolver?</div></div>
      <label class="field assistant-select" for="assistant-service"><span>Elige un servicio para comenzar</span><select id="assistant-service"><option value="">Selecciona una opción</option>${options}</select></label>
      <div class="assistant-question"><label class="sr-only" for="assistant-question">Escribe tu pregunta</label><input id="assistant-question" maxlength="400" placeholder="O escribe tu pregunta…" type="text"><button class="button button-dark" id="ask-assistant" type="button">Preguntar <span aria-hidden="true">↗</span></button></div>
      <div class="assistant-response-actions" id="assistant-response-actions"></div>
      <p class="assistant-disclaimer">La información es general y no sustituye la orientación de un asesor. No incluyas datos confidenciales.</p>
    </div><aside class="assistant-aside"><p class="eyebrow">¿CÓMO TE AYUDAMOS?</p><h2>Una conversación para encontrar el camino.</h2><ul class="check-list"><li>Explora los servicios disponibles.</li><li>Consulta respuestas de nuestra guía informativa.</li><li>Pasa tu servicio elegido a una solicitud de asesoría.</li></ul>${buttonLink("#/servicios", "Ver todos los servicios", true)}</aside></div></section>`;
  }

  function advisorPage(selectedService) {
    const chosen = services[selectedService] ? selectedService : "";
    const options = serviceIds.map((id) => `<option value="${esc(id)}" ${id === chosen ? "selected" : ""}>${esc(services[id].name)}</option>`).join("");
    const defaultMessage = chosen ? `Hola, me gustaría recibir orientación sobre ${services[chosen].name}. ¿Podrían ayudarme a conocer los siguientes pasos?` : "Hola, me gustaría conocer más sobre los servicios de NLX Brand y recibir orientación para mi negocio.";
    return `<section class="page-hero compact-hero"><div class="container"><p class="eyebrow">ATENCIÓN PERSONALIZADA</p><h1>Hablemos de tu <span>próximo paso.</span></h1><p class="hero-description">Elige un servicio y revisa el mensaje antes de continuar por WhatsApp.</p></div></section>
    <section class="section"><div class="container advisor-layout"><div class="advisor-card">
      <label class="field" for="advisor-service"><span>¿Sobre qué servicio quieres conversar?</span><select id="advisor-service"><option value="">Selecciona un servicio</option>${options}</select></label>
      <label class="field" for="advisor-message"><span>Revisa y edita tu mensaje</span><textarea id="advisor-message" maxlength="1200" rows="5">${esc(defaultMessage)}</textarea></label>
      <p class="form-status" id="advisor-status" role="status" aria-live="polite"></p>
      <a class="button button-dark" id="whatsapp-link" href="#" target="_blank" rel="noopener noreferrer">Continuar a WhatsApp <span aria-hidden="true">↗</span></a>
      <p class="muted small-text">WhatsApp solo se abrirá después de que revises y confirmes el mensaje. El número de atención debe configurarse antes de usar este canal.</p>
    </div><div class="contact-info"><span class="contact-icon" aria-hidden="true">✳</span><p class="eyebrow">TE ACOMPAÑAMOS</p><h2>Atención cercana, desde el primer contacto.</h2><p class="muted">Comparte solo la información necesaria para iniciar la conversación. Nunca envíes contraseñas, documentos de identidad ni datos bancarios por este canal.</p><a class="text-link" href="#/servicios">Explorar servicios <span aria-hidden="true">↗</span></a></div></div></section>`;
  }

  function requestPage(selectedService) {
    const id = services[selectedService] ? selectedService : "";
    if (!id) return `<section class="page-hero"><div class="container"><p class="eyebrow">INICIA UNA CONSULTA</p><h1>¿Qué servicio <span>te interesa?</span></h1><p class="hero-description">Selecciona un servicio para ver las preguntas adecuadas y continuar con tu consulta.</p><div class="service-grid">${serviceCards()}</div></div></section>`;
    return `<section class="page-hero compact-hero"><div class="container"><p class="eyebrow">INICIA UNA CONSULTA · ${esc(services[id].name.toUpperCase())}</p><h1>Cuéntanos lo <span>esencial.</span></h1><p class="hero-description">Completa este formulario y un asesor podrá revisar tu solicitud.</p></div></section><section class="section form-section" id="main-form"><div class="container form-layout">${serviceForm(id)}<aside class="form-aside"><p class="eyebrow">${esc(services[id].name.toUpperCase())}</p><h3>Estamos aquí para orientarte.</h3><p>Usamos tu información únicamente para atender esta consulta.</p></aside></div></section>`;
  }

  function notFound() {
    return `<section class="page-hero"><div class="container"><p class="eyebrow">PÁGINA NO ENCONTRADA</p><h1>Volvamos a <span>encontrar el camino.</span></h1>${buttonLink("#/", "Volver al inicio")}</div></section>`;
  }

  function render() {
    const hash = window.location.hash.slice(1) || "/";
    const queryIndex = hash.indexOf("?");
    const path = queryIndex < 0 ? hash : hash.slice(0, queryIndex);
    const query = new URLSearchParams(queryIndex < 0 ? "" : hash.slice(queryIndex + 1));
    const selectedService = query.get("servicio") || "";
    let content;
    if (path === "/") content = homePage();
    else if (path === "/servicios") content = serviceDirectory();
    else if (path.startsWith("/servicios/")) {
      let serviceId = "";
      try { serviceId = decodeURIComponent(path.slice("/servicios/".length)); } catch (_) { /* Invalid route: render the not-found page. */ }
      content = servicePage(serviceId);
    }
    else if (path === "/asistente") content = assistantPage(selectedService);
    else if (path === "/asesoria") content = advisorPage(selectedService);
    else if (path === "/solicitar") content = requestPage(selectedService);
    else content = notFound();
    app.innerHTML = content;
    app.querySelector("h1")?.setAttribute("tabindex", "-1");
    if (path === "/asesoria") updateWhatsAppLink();
    document.title = path.startsWith("/servicios/") && services[path.slice("/servicios/".length)]
      ? `${services[path.slice("/servicios/".length)].name} | NLX Brand`
      : path === "/" ? "NLX Brand Enterprise | Impulsa tu negocio" : "NLX Brand Enterprise | Servicios para tu negocio";
  }

  function addChatMessage(text, isUser) {
    const messages = document.getElementById("chat-messages");
    if (!messages) return;
    const message = document.createElement("div");
    message.className = `chat-bubble ${isUser ? "user-bubble" : "bot-bubble"}`;
    message.textContent = text;
    messages.appendChild(message);
    message.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }

  function advisorAction(id, text) {
    const actions = document.getElementById("assistant-response-actions");
    if (!actions) return;
    const request = document.createElement("a");
    request.className = "text-link";
    request.href = requestHref(id || "prestamos");
    request.textContent = "Iniciar una consulta";
    actions.appendChild(request);
    const advisor = document.createElement("a");
    advisor.className = "text-link";
    advisor.href = `#/asesoria${id ? `?servicio=${encodeURIComponent(id)}` : ""}`;
    advisor.textContent = text || "Hablar con un asesor";
    actions.appendChild(advisor);
  }

  function askAssistant() {
    const input = document.getElementById("assistant-question");
    const select = document.getElementById("assistant-service");
    if (!input || !select) return;
    const question = input.value.trim();
    const id = select.value;
    const actions = document.getElementById("assistant-response-actions");
    if (actions) actions.replaceChildren();
    if (!question && !id) {
      addChatMessage("Selecciona un servicio o escribe qué necesitas para poder orientarte.", false);
      return;
    }
    if (question) addChatMessage(question, true);
    const loanDecision = /aprobaci[oó]n|aprob(ar|ado)|tasa(s)?|desembol(s|z)o|cu[aá]nto.*pr[eé]stamo|monto/i.test(question);
    if (loanDecision) {
      addChatMessage("Las condiciones, tasas, aprobación y desembolso requieren revisión individual. No tengo información verificada para confirmarlos; un asesor puede orientarte sobre tu caso.", false);
      advisorAction("prestamos", "Consultar con un asesor");
    } else {
      const knowledge = Array.isArray(config.knowledgeBase) ? config.knowledgeBase : [];
      const searchable = knowledge.flatMap((entry) => (entry.questions || []).map((item) => ({
        question: `${item.question} ${item.keywords || ""}`,
        answer: item.answer,
        service: entry.service
      })));
      const match = question && searchable.find((item) => item.question.toLocaleLowerCase("es").split(/\W+/).filter((word) => word.length > 3).some((word) => question.toLocaleLowerCase("es").includes(word)));
      if (match) {
        addChatMessage(match.answer, false);
        advisorAction(id || match.service, "Solicitar asesoría");
      } else if (id && services[id]) {
        addChatMessage(`${services[id].intro} ${services[id].steps[0]}`, false);
        advisorAction(id, "Continuar con este servicio");
      } else if (question) {
        addChatMessage("No encuentro una respuesta verificada a eso en mi guía. Para darte información precisa, lo mejor es consultarlo con un asesor.", false);
        advisorAction("", "Hablar con un asesor");
      }
    }
    if (input) input.value = "";
  }

  function diagnosisDetails() {
    return Object.keys(currentDiagnosis).length === 3 ? recommendations(currentDiagnosis) : [];
  }

  function showRecommendations(form) {
    const fields = ["presence", "salesChannel", "leadCapture"];
    const answers = Object.fromEntries(fields.map((key) => [key, form.elements[key].value]));
    if (Object.values(answers).some((value) => !value)) {
      form.reportValidity();
      form.querySelector("#recommendations").hidden = true;
      return;
    }
    currentDiagnosis = answers;
    const result = form.querySelector("#recommendations");
    result.innerHTML = `<h4>Ideas para tu siguiente paso</h4><ul class="check-list">${recommendations(answers).map((item) => `<li>${esc(item)}</li>`).join("")}</ul><p>¿Te gustaría conversar sobre estas oportunidades?</p>`;
    result.hidden = false;
  }

  function getFormDetails(form, service) {
    const data = new FormData(form);
    if (service === "prestamos") return { motive: data.get("motive").trim() };
    if (service === "crece-negocios") return { ...currentDiagnosis, recommendations: diagnosisDetails() };
    if (service === "paginas-web") return {
      websiteType: data.get("websiteType"),
      objective: data.get("objective").trim(),
      features: data.get("features").trim(),
      deadline: data.get("deadline")
    };
    return {
      projectDescription: data.get("projectDescription").trim(),
      expectedOutcome: data.get("expectedOutcome").trim()
    };
  }

  function updateFormStatus(form, message, state) {
    const status = form.querySelector(".form-status");
    status.textContent = message;
    status.className = `form-status ${state || ""}`;
  }

  function handleFormSubmit(event) {
    const form = event.target.closest("[data-service-form]");
    if (!form) return;
    event.preventDefault();
    if (submitting) return;
    const service = form.dataset.serviceForm;
    if (service === "crece-negocios" && !diagnosisDetails().length) {
      updateFormStatus(form, "Completa el diagnóstico y consulta las recomendaciones antes de enviar.", "status-error");
      form.querySelector("#recommendations")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    if (data.get("website")) return;
    const payload = {
      requestId: submitKey || (window.crypto?.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`),
      service,
      name: String(data.get("name") || "").trim(),
      contact: String(data.get("contact") || "").trim(),
      details: getFormDetails(form, service)
    };
    if (service === "crece-negocios") payload.motive = "Solicitud de asesoría tras diagnóstico comercial.";
    else if (service === "prestamos") payload.motive = String(data.get("motive") || "").trim();
    else payload.motive = services[service].name;
    submitKey = payload.requestId;
    submitting = true;
    const submitButton = form.querySelector(".submit-button");
    const label = form.querySelector("[data-submit-label]");
    submitButton.disabled = true;
    label.textContent = "Enviando consulta…";
    updateFormStatus(form, "Estamos enviando tu consulta de forma segura.", "");
    fetch("/api/consultas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }).then(async (response) => {
      const body = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(body.error || "No pudimos enviar tu consulta. Inténtalo de nuevo o contacta con un asesor.");
      form.reset();
      submitKey = "";
      currentDiagnosis = {};
      const recommendationsPanel = form.querySelector("#recommendations");
      if (recommendationsPanel) recommendationsPanel.hidden = true;
      updateFormStatus(form, "¡Listo! Recibimos tu consulta. Un asesor podrá revisar tu solicitud.", "status-success");
      label.textContent = "Consulta recibida";
    }).catch((error) => {
      updateFormStatus(form, `${error.message} También puedes preparar un mensaje para WhatsApp.`, "status-error");
      label.textContent = "Reintentar envío";
      const fallback = form.querySelector(".form-whatsapp");
      fallback.href = `#/asesoria?servicio=${encodeURIComponent(service)}`;
      fallback.focus();
    }).finally(() => {
      submitting = false;
      submitButton.disabled = false;
    });
  }

  function updateWhatsAppLink() {
    const link = document.getElementById("whatsapp-link");
    const message = document.getElementById("advisor-message");
    const select = document.getElementById("advisor-service");
    const status = document.getElementById("advisor-status");
    if (!link || !message || !select) return;
    const number = String(config.whatsappNumber || "").replace(/\D/g, "");
    if (!number) {
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-disabled");
      link.href = "#";
      status.textContent = "El canal de WhatsApp todavía no está configurado. Puedes iniciar una consulta desde la página de tu servicio.";
      status.className = "form-status status-error";
      return;
    }
    link.removeAttribute("aria-disabled");
    link.classList.remove("is-disabled");
    link.href = `https://wa.me/${number}?text=${encodeURIComponent(message.value)}`;
    status.textContent = "";
    status.className = "form-status";
  }

  document.addEventListener("submit", handleFormSubmit);
  document.addEventListener("input", (event) => {
    if (event.target.closest("[data-service-form]") && !submitting) submitKey = "";
    if (event.target.id === "advisor-message") updateWhatsAppLink();
  });
  document.addEventListener("change", (event) => {
    if (event.target.closest("[data-service-form]") && !submitting) submitKey = "";
    if (event.target.closest(".diagnosis-fields")) {
      currentDiagnosis = {};
      const result = event.target.closest("form").querySelector("#recommendations");
      if (result) result.hidden = true;
    }
    if (event.target.id === "advisor-service") {
      const message = document.getElementById("advisor-message");
      if (message) message.value = event.target.value
        ? `Hola, me gustaría recibir orientación sobre ${services[event.target.value].name}. ¿Podrían ayudarme a conocer los siguientes pasos?`
        : "Hola, me gustaría conocer más sobre los servicios de NLX Brand y recibir orientación para mi negocio.";
      updateWhatsAppLink();
    }
  });
  document.addEventListener("click", (event) => {
    if (event.target.closest("#whatsapp-link")?.getAttribute("aria-disabled") === "true") {
      event.preventDefault();
      return;
    }
    const askButton = event.target.closest("#ask-assistant");
    if (askButton) askAssistant();
    const diagnosisButton = event.target.closest(".diagnosis-button");
    if (diagnosisButton) showRecommendations(diagnosisButton.closest("form"));
    const menuButton = event.target.closest(".menu-toggle");
    if (menuButton) {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      document.getElementById("primary-menu").classList.toggle("menu-open", !expanded);
    }
    const navLink = event.target.closest(".nav-menu a");
    if (navLink) {
      document.getElementById("primary-menu").classList.remove("menu-open");
      document.querySelector(".menu-toggle")?.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.id === "assistant-question") askAssistant();
  });
  window.addEventListener("hashchange", () => {
    render();
    window.scrollTo(0, 0);
  });
  document.getElementById("current-year").textContent = String(new Date().getFullYear());
  render();
})();
