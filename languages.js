/* languages.js — CoolGym i18n (EN ↔ ES) */

// 1) Diccionario de traducciones (solo ES; EN es el original del HTML)
const i18n = {
  es: {
    // Header & nav
    nav_home: "Inicio",
    nav_features: "Funcionalidades",
    nav_benefits: "Beneficios",
    nav_about: "Nosotros",
    nav_contact: "Contacto",
    launch_prototype: "Lanzar prototipo",

    // Hero
    hero_title: "Gestión Inteligente de Equipos Fitness",
    hero_subtitle:
      "Conectamos gimnasios y entrenadores con proveedores para alquilar, comprar o arrendar máquinas inteligentes con monitoreo en tiempo real y mantenimiento preventivo.",
    hero_try_now: "Pruébalo ahora",
    hero_how_works: "¿Cómo funciona?",
    trust_us: "Confían en nosotros",

    // For whom
    for_whom_title: "¿Para quién es CoolGym?",
    for_whom_gyms_title: "Gimnasios y Entrenadores",
    for_whom_gyms_desc:
      "Accede a equipamiento inteligente moderno sin grandes costos iniciales y gestiona uso, desgaste y energía en un solo lugar.",
    for_whom_providers_title: "Proveedores de Equipos",
    for_whom_providers_desc:
      "Ofrece ventas, alquileres y leasing con telemetría conectada, mantenimiento preventivo e ingresos recurrentes.",

    // Features
    features_title: "Funcionalidades Clave",
    f_monitoring_title: "Monitoreo en Tiempo Real",
    f_monitoring_desc:
      "Sigue sesiones de uso, indicadores de desgaste y consumo energético de cada máquina.",
    f_reports_title: "Reportes de Rendimiento",
    f_reports_desc:
      "Genera automáticamente insights de utilización, uptime y ahorros de energía.",
    f_alerts_title: "Alertas Automatizadas",
    f_alerts_desc:
      "Notificaciones ante fallas, comportamientos anómalos y ventanas de mantenimiento preventivo.",
    f_history_title: "Historial de Rendimiento",
    f_history_desc:
      "Registro completo de la operación histórica de cada equipo.",
    f_maintenance_title: "Mantenimiento Programado",
    f_maintenance_desc: "Planificación inteligente de mantenimiento preventivo.",
    f_techs_title: "Conexión con Técnicos",
    f_techs_desc:
      "Acceso directo a profesionales especializados en tu zona.",

    // Benefits
    benefits_title: "Beneficios",
    benefits_tab_gyms: "Para Gimnasios y Entrenadores",
    benefits_tab_providers: "Para Proveedores",

    b_gym_1: "Menor CAPEX mediante alquiler/leasing",
    b_gym_2: "Menos averías con mantenimiento preventivo",
    b_gym_3: "Optimización del consumo energético",
    b_gym_4: "Mejor experiencia de miembros y mayor disponibilidad",
    b_gym_5: "Renovación de equipos basada en datos",

    b_prov_1: "Ingresos recurrentes (alquiler y leasing)",
    b_prov_2: "Telemetría para servicio proactivo",
    b_prov_3: "Gestión de flota e historial de clientes",
    b_prov_4: "Reportes automáticos para cumplimiento de SLAs",
    b_prov_5: "Upsell y renovaciones de contrato a tiempo",

    // Video CTA
    vcta_title: "Mira CoolGym en Acción",
    vcta_subtitle:
      "Observa cómo funciona nuestra plataforma para equipos de gimnasio inteligentes y por qué los clientes confían en nosotros para maximizar el uptime y el ROI.",
    vcta_b1: "Resumen del producto",
    vcta_b2: "Recorrido del panel real",
    vcta_try: "Pruébalo ahora",
    vcta_consult: "Solicitar consulta",
    vcta_video_title: "CoolGym: Gestión Inteligente de Fitness",
    vcta_video_duration: "Duración: 2:36",

    // How it works
    how_title: "¿Cómo Funciona?",
    how_1_title: "Conecta tus máquinas",
    how_1_desc:
      "Empareja bicicletas estáticas, cintas de correr y elípticas con la plataforma.",
    how_2_title: "Monitoreo automático",
    how_2_desc:
      "Nuestro sistema comienza a recopilar y analizar datos en tiempo real.",
    how_3_title: "Recibe alertas",
    how_3_desc:
      "Te notificamos ante cualquier anomalía o necesidad de mantenimiento.",
    how_4_title: "Contacto con técnicos de la empresa",
    how_4_desc:
      "Agenda de inmediato técnicos de confianza de proveedores asociados.",

    // About
    about_title: "Sobre CoolGym",
    mission_title: "Misión",
    mission_desc:
      "Modernizar la industria del fitness conectando proveedores con gimnasios y entrenadores mediante equipos inteligentes, telemetría y mantenimiento preventivo.",
    vision_title: "Visión",
    vision_desc:
      "Convertirnos en la plataforma líder en LATAM para la gestión de equipos de gimnasio conectados.",

    // Pricing
    pricing_title: "Planes de Precios",
    pricing_tab_users: "Para Usuarios",
    pricing_tab_providers: "Para Proveedores",

    plan_basic: "Básico",
    plan_standard: "Estándar",
    plan_premium: "Premium",

    plan_u_basic_sub: "Hasta 6 máquinas",
    plan_u_standard_sub: "Hasta 12 máquinas",
    plan_u_premium_sub: "Hasta 24 máquinas",

    pf_u_b1: "Monitoreo de temperatura en tiempo real",
    pf_u_b2: "Alertas por email ante fallas críticas",
    pf_u_b3: "Encendido/apagado remoto",
    pf_u_b4: "Registro de historial de mantenimiento",
    pf_u_b5: "Soporte por email",

    pf_u_s1: "Todo lo de Básico",
    pf_u_s2: "Monitoreo avanzado (energía, uso)",
    pf_u_s3: "Ajuste remoto de configuraciones",
    pf_u_s4: "Reportes mensuales de energía",
    pf_u_s5: "Mantenimiento programado",

    pf_u_p1: "Todo lo de Estándar",
    pf_u_p2: "Monitoreo completo (uso, energía, tiempo de operación)",
    pf_u_p3: "Mantenimiento preventivo auto-programado",
    pf_u_p4: "Panel de analítica exclusivo",

    plan_p_small: "Pequeña Empresa",
    plan_p_medium: "Mediana Empresa",
    plan_p_enterprise: "Enterprise Premium",

    plan_p_small_sub: "Gestiona hasta 10 clientes",
    plan_p_medium_sub: "Hasta 30 clientes",
    plan_p_enterprise_sub: "Clientes ilimitados",

    pf_p_s1: "Gestión de clientes y unidades",
    pf_p_s2: "Programación de visitas técnicas",
    pf_p_s3: "Reportes técnicos básicos",
    pf_p_s4: "Notificaciones de fallas de clientes",
    pf_p_s5: "Historial de servicio",
    pf_p_s6: "Soporte por email",

    pf_p_m1: "Todo lo de Pequeña Empresa",
    pf_p_m2: "Reportes técnicos detallados",
    pf_p_m3: "Métricas de rendimiento de técnicos",
    pf_p_m4: "Encuestas de satisfacción de clientes",
    pf_p_m5: "Panel de servicio",
    pf_p_m6: "Soporte prioritario",

    pf_p_e1: "Todo lo de Mediana Empresa",
    pf_p_e2: "Panel de administración avanzado",
    pf_p_e3: "Alertas de mantenimiento predictivo",
    pf_p_e4: "Exportación de datos históricos",
    pf_p_e5: "Reportes personalizados y marca propia",

    // Testimonials
    testi_title: "Lo que dicen nuestros clientes",
    t1: "“CoolGym nos ayudó a reducir significativamente el tiempo fuera de servicio y los costos de energía. Nuestros miembros notaron la diferencia.”",
    t2: "“Como proveedor, la telemetría nos permite ofrecer mantenimiento proactivo y renovar contratos a tiempo. Un cambio de juego.”",
    t3: "“Los datos en tiempo real y las alertas mejoraron nuestra planificación y presupuesto. Lo recomendamos a cualquier gimnasio.”",
    tpos1: "Gerente de Operaciones de Gimnasio",
    tpos2: "Proveedor de Equipos",
    tpos3: "Propietario de Estudio",
    prev_testimonial: "Testimonio anterior",
    next_testimonial: "Siguiente testimonio",

    // CTA final
    cta_title:
      "¿Listo para optimizar la gestión de tus equipos de gimnasio?",
    cta_subtitle:
      "Solicita una demo gratuita y descubre cómo CoolGym puede potenciar tu negocio.",
    form_name: "Nombre completo",
    form_email: "Correo electrónico",
    form_phone: "Teléfono",
    form_business_type: "Tipo de negocio",
    form_bt_placeholder: "Tipo de negocio",
    bt_gym: "Gimnasio",
    bt_trainer: "Entrenador/Estudio",
    bt_provider: "Proveedor de equipos",
    bt_other: "Otro",
    request_demo: "Solicitar demo",
    form_success:
      "¡Gracias por tu interés! Nos pondremos en contacto pronto para coordinar tu demo.",

    // Footer
    footer_tagline: "Gestión inteligente de equipos de gimnasio",
    f_company: "Empresa",
    f_solutions: "Soluciones",
    f_support: "Soporte",
    f_contact: "Contacto",
    f_about: "Sobre nosotros",
    f_team: "Nuestro equipo",
    f_blog: "Blog",
    f_press: "Prensa",
    f_for_gyms: "Para gimnasios y entrenadores",
    f_for_providers: "Para proveedores",
    f_pricing: "Precios",
    f_help_center: "Centro de ayuda",
    f_tutorials: "Tutoriales",
    f_faq: "Preguntas frecuentes",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
    cookies: "Política de cookies",
    rights_reserved: "Todos los derechos reservados.",

    // Cookies & misc
    cookies_message:
      "Usamos cookies para mejorar tu experiencia en nuestro sitio web.",
    more_info: "Más información",
    accept: "Aceptar",
    decline: "Rechazar",
    back_to_top: "Volver arriba"
  }
};

// 2) Utilidades
function setBtnLabel(lang) {
  const btn = document.getElementById("language-toggle");
  if (btn) btn.textContent = lang === "en" ? "EN" : "ES";
}

function storeOriginal(el) {
  if (!el.hasAttribute("data-i18n-original")) {
    const text =
      el.tagName === "INPUT" || el.tagName === "TEXTAREA"
        ? el.placeholder
        : el.textContent;
    el.setAttribute("data-i18n-original", text ?? "");
  }
}

function restoreOriginal(el) {
  const orig = el.getAttribute("data-i18n-original");
  if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
    if (orig != null) el.placeholder = orig;
  } else {
    if (orig != null) el.textContent = orig;
  }
}

function t(key) {
  return (i18n.es && i18n.es[key]) || "";
}

// 3) Marca elementos con claves i18n (no dependemos del texto)
function addI18nAttributes() {
  // Nav
  const mapSel = [
    [".nav-menu a[href='#start']", "nav_home"],
    [".nav-menu a[href='#features']", "nav_features"],
    [".nav-menu a[href='#benefits']", "nav_benefits"],
    [".nav-menu a[href='#about-us']", "nav_about"],
    [".nav-menu a[href='#contact']", "nav_contact"]
  ];
  mapSel.forEach(([sel, key]) => {
    const el = document.querySelector(sel);
    if (el) el.setAttribute("data-i18n", key);
  });

  // Header buttons
  const launchBtn = document.querySelector(".btn.btn-secondary");
  if (launchBtn) launchBtn.setAttribute("data-i18n", "launch_prototype");

  // Hero
  const heroTitle = document.querySelector(".hero-content h2");
  const heroSub = document.querySelector(".hero-content p");
  const heroTry = document.querySelector(".hero-cta .btn-primary");
  const heroHow = document.querySelector(".hero-cta .btn.btn-outline");
  const trust = document.querySelector(".hero-clients p");
  if (heroTitle) heroTitle.setAttribute("data-i18n", "hero_title");
  if (heroSub) heroSub.setAttribute("data-i18n", "hero_subtitle");
  if (heroTry) heroTry.setAttribute("data-i18n", "hero_try_now");
  if (heroHow) heroHow.setAttribute("data-i18n", "hero_how_works");
  if (trust) trust.setAttribute("data-i18n", "trust_us");

  // For whom
  const fwTitle = document.querySelector("#for-whom .section-title");
  if (fwTitle) fwTitle.setAttribute("data-i18n", "for_whom_title");
  const cards = document.querySelectorAll("#for-whom .card");
  if (cards[0]) {
    const h3 = cards[0].querySelector("h3");
    const p = cards[0].querySelector("p");
    if (h3) h3.setAttribute("data-i18n", "for_whom_gyms_title");
    if (p) p.setAttribute("data-i18n", "for_whom_gyms_desc");
  }
  if (cards[1]) {
    const h3 = cards[1].querySelector("h3");
    const p = cards[1].querySelector("p");
    if (h3) h3.setAttribute("data-i18n", "for_whom_providers_title");
    if (p) p.setAttribute("data-i18n", "for_whom_providers_desc");
  }

  // Features
  const featTitle = document.querySelector("#features .section-title");
  if (featTitle) featTitle.setAttribute("data-i18n", "features_title");
  const f = document.querySelectorAll("#features .feature");
  const fKeys = [
    ["f_monitoring_title", "f_monitoring_desc"],
    ["f_reports_title", "f_reports_desc"],
    ["f_alerts_title", "f_alerts_desc"],
    ["f_history_title", "f_history_desc"],
    ["f_maintenance_title", "f_maintenance_desc"],
    ["f_techs_title", "f_techs_desc"]
  ];
  f.forEach((el, i) => {
    const h3 = el.querySelector("h3");
    const p = el.querySelector("p");
    if (h3) h3.setAttribute("data-i18n", fKeys[i][0]);
    if (p) p.setAttribute("data-i18n", fKeys[i][1]);
  });

  // Benefits
  const benTitle = document.querySelector("#benefits .section-title");
  if (benTitle) benTitle.setAttribute("data-i18n", "benefits_title");
  const tabs = document.querySelectorAll(".benefits .tabs-header .tab-btn");
  if (tabs[0]) tabs[0].setAttribute("data-i18n", "benefits_tab_gyms");
  if (tabs[1]) tabs[1].setAttribute("data-i18n", "benefits_tab_providers");

  // Benefits lists
  const gymsList = document.querySelectorAll("#gyms .benefit-item p");
  const gymsKeys = ["b_gym_1", "b_gym_2", "b_gym_3", "b_gym_4", "b_gym_5"];
  gymsList.forEach((p, i) => p.setAttribute("data-i18n", gymsKeys[i]));

  const provList = document.querySelectorAll("#providers .benefit-item p");
  const provKeys = ["b_prov_1", "b_prov_2", "b_prov_3", "b_prov_4", "b_prov_5"];
  provList.forEach((p, i) => p.setAttribute("data-i18n", provKeys[i]));

  // Video CTA
  const vTitle = document.querySelector("#video-demo .section-title");
  const vSub = document.querySelector("#video-demo .video-text p");
  const vBens = document.querySelectorAll(".video-benefit span");
  const vBtnTry = document.querySelector(".video-cta-buttons .btn-primary");
  const vBtnConsult = document.querySelector(".video-cta-buttons .btn.btn-outline");
  const vInfoTitle = document.querySelector(".video-info h4");
  const vInfoDur = document.querySelector(".video-info p");
  if (vTitle) vTitle.setAttribute("data-i18n", "vcta_title");
  if (vSub) vSub.setAttribute("data-i18n", "vcta_subtitle");
  if (vBens[0]) vBens[0].setAttribute("data-i18n", "vcta_b1");
  if (vBens[1]) vBens[1].setAttribute("data-i18n", "vcta_b2");
  if (vBtnTry) vBtnTry.setAttribute("data-i18n", "vcta_try");
  if (vBtnConsult) vBtnConsult.setAttribute("data-i18n", "vcta_consult");
  if (vInfoTitle) vInfoTitle.setAttribute("data-i18n", "vcta_video_title");
  if (vInfoDur) vInfoDur.setAttribute("data-i18n", "vcta_video_duration");

  // How it works
  const howTitle = document.querySelector("#how-it-works .section-title");
  if (howTitle) howTitle.setAttribute("data-i18n", "how_title");
  const stepsH3 = document.querySelectorAll("#how-it-works .step-content h3");
  const stepsP = document.querySelectorAll("#how-it-works .step-content p");
  const sH3Keys = ["how_1_title", "how_2_title", "how_3_title", "how_4_title"];
  const sPKeys = ["how_1_desc", "how_2_desc", "how_3_desc", "how_4_desc"];
  stepsH3.forEach((el, i) => el.setAttribute("data-i18n", sH3Keys[i]));
  stepsP.forEach((el, i) => el.setAttribute("data-i18n", sPKeys[i]));

  // About
  const aboutTitle = document.querySelector("#about-us .section-title");
  if (aboutTitle) aboutTitle.setAttribute("data-i18n", "about_title");
  const missionH = document.querySelector(".mission h3");
  const missionP = document.querySelector(".mission p");
  const visionH = document.querySelector(".vision h3");
  const visionP = document.querySelector(".vision p");
  if (missionH) missionH.setAttribute("data-i18n", "mission_title");
  if (missionP) missionP.setAttribute("data-i18n", "mission_desc");
  if (visionH) visionH.setAttribute("data-i18n", "vision_title");
  if (visionP) visionP.setAttribute("data-i18n", "vision_desc");

  // Pricing
  const pTitle = document.querySelector("#pricing .section-title");
  if (pTitle) pTitle.setAttribute("data-i18n", "pricing_title");
  const pTabs = document.querySelectorAll("#pricing .tabs-header .tab-btn");
  if (pTabs[0]) pTabs[0].setAttribute("data-i18n", "pricing_tab_users");
  if (pTabs[1]) pTabs[1].setAttribute("data-i18n", "pricing_tab_providers");

  const planCardsUsers = document.querySelectorAll("#users .plan-card");
  const planNamesUsers = ["plan_basic", "plan_standard", "plan_premium"];
  const planSubsUsers = ["plan_u_basic_sub", "plan_u_standard_sub", "plan_u_premium_sub"];
  planCardsUsers.forEach((card, i) => {
    const title = card.querySelector(".plan-title");
    const sub = card.querySelector(".plan-subtitle");
    if (title) title.setAttribute("data-i18n", planNamesUsers[i]);
    if (sub) sub.setAttribute("data-i18n", planSubsUsers[i]);
  });

  const uFeaturesKeys = [
    ["pf_u_b1","pf_u_b2","pf_u_b3","pf_u_b4","pf_u_b5"],
    ["pf_u_s1","pf_u_s2","pf_u_s3","pf_u_s4","pf_u_s5"],
    ["pf_u_p1","pf_u_p2","pf_u_p3","pf_u_p4"]
  ];
  planCardsUsers.forEach((card, i) => {
    const lis = card.querySelectorAll(".plan-features li");
    lis.forEach((li, idx) => {
      const key = (uFeaturesKeys[i]||[])[idx];
      if (key) li.setAttribute("data-i18n", key);
    });
  });

  const planCardsProv = document.querySelectorAll("#providers .plan-card");
  const planNamesProv = ["plan_p_small","plan_p_medium","plan_p_enterprise"];
  const planSubsProv = ["plan_p_small_sub","plan_p_medium_sub","plan_p_enterprise_sub"];
  planCardsProv.forEach((card, i) => {
    const title = card.querySelector(".plan-title");
    const sub = card.querySelector(".plan-subtitle");
    if (title) title.setAttribute("data-i18n", planNamesProv[i]);
    if (sub) sub.setAttribute("data-i18n", planSubsProv[i]);
  });

  const pFeaturesKeys = [
    ["pf_p_s1","pf_p_s2","pf_p_s3","pf_p_s4","pf_p_s5","pf_p_s6"],
    ["pf_p_m1","pf_p_m2","pf_p_m3","pf_p_m4","pf_p_m5","pf_p_m6"],
    ["pf_p_e1","pf_p_e2","pf_p_e3","pf_p_e4","pf_p_e5"]
  ];
  planCardsProv.forEach((card, i) => {
    const lis = card.querySelectorAll(".plan-features li");
    lis.forEach((li, idx) => {
      const key = (pFeaturesKeys[i]||[])[idx];
      if (key) li.setAttribute("data-i18n", key);
    });
  });

  // Testimonials
  const testiTitle = document.querySelector(".testimonials .section-title");
  if (testiTitle) testiTitle.setAttribute("data-i18n", "testi_title");
  const testiPs = document.querySelectorAll(".testimonial-content > p");
  const testiPos = document.querySelectorAll(".testimonial-author div p");
  ["t1","t2","t3"].forEach((k,i)=>testiPs[i] && testiPs[i].setAttribute("data-i18n",k));
  ["tpos1","tpos2","tpos3"].forEach((k,i)=>testiPos[i] && testiPos[i].setAttribute("data-i18n",k));
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  if (prevBtn) prevBtn.setAttribute("data-i18n-attr","aria-label:prev_testimonial");
  if (nextBtn) nextBtn.setAttribute("data-i18n-attr","aria-label:next_testimonial");

  // CTA final + form
  const ctaH2 = document.querySelector(".cta-content h2");
  const ctaP = document.querySelector(".cta-content > p");
  const form = document.getElementById("demo-form");
  if (ctaH2) ctaH2.setAttribute("data-i18n", "cta_title");
  if (ctaP) ctaP.setAttribute("data-i18n", "cta_subtitle");
  if (form) {
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const bt = document.getElementById("business-type");
    const submit = form.querySelector("button[type='submit']");
    if (name) name.setAttribute("data-i18n", "form_name");
    if (email) email.setAttribute("data-i18n", "form_email");
    if (phone) phone.setAttribute("data-i18n", "form_phone");
    if (bt) bt.setAttribute("data-i18n", "form_business_type");
    if (submit) submit.setAttribute("data-i18n", "request_demo");
  }
  const successMsg = document.querySelector("#form-success p");
  if (successMsg) successMsg.setAttribute("data-i18n","form_success");

  // Footer
  const tagline = document.querySelector(".footer-logo p");
  if (tagline) tagline.setAttribute("data-i18n","footer_tagline");
  const footMap = [
    [".footer-column:nth-of-type(1) h4","f_company"],
    [".footer-column:nth-of-type(2) h4","f_solutions"],
    [".footer-column:nth-of-type(3) h4","f_support"],
    [".footer-column:nth-of-type(4) h4","f_contact"],
    [".footer-column:nth-of-type(1) a[href='#about-us']","f_about"],
    [".footer-column:nth-of-type(1) a[href='#team']","f_team"],
    [".footer-column:nth-of-type(1) a[href='#blog']","f_blog"],
    [".footer-column:nth-of-type(1) a[href='#press']","f_press"],
    [".footer-column:nth-of-type(2) a[href='#businesses']","f_for_gyms"],
    [".footer-column:nth-of-type(2) a[href='#suppliers']","f_for_providers"],
    [".footer-column:nth-of-type(2) a[href='#pricing']","f_pricing"],
    [".footer-column:nth-of-type(3) a[href='#help']","f_help_center"],
    [".footer-column:nth-of-type(3) a[href='#tutorials']","f_tutorials"],
    [".footer-column:nth-of-type(3) a[href='#faq']","f_faq"],
    [".legal-links a[href='#terms']","terms"],
    [".legal-links a[href='#privacy']","privacy"],
    [".legal-links a[href='#cookies']","cookies"]
  ];
  footMap.forEach(([sel,key])=>{
    const el = document.querySelector(sel);
    if (el) el.setAttribute("data-i18n",key);
  });

  // Cookie bar
  const cookieBar = document.querySelector(".cookie-consent p");
  if (cookieBar) {
    cookieBar.setAttribute("data-i18n-html","cookies_message|more_info");
  }
  const cookieAccept = document.getElementById("cookie-accept");
  const cookieDecline = document.getElementById("cookie-decline");
  if (cookieAccept) cookieAccept.setAttribute("data-i18n","accept");
  if (cookieDecline) cookieDecline.setAttribute("data-i18n","decline");

  // Back-to-top aria
  const backTop = document.getElementById("back-to-top");
  if (backTop) backTop.setAttribute("data-i18n-attr","aria-label:back_to_top");
}

// 4) Aplicar traducciones/restaurar original
function applyLanguage(lang) {
  // textos
  document.querySelectorAll("[data-i18n]").forEach(el => {
    storeOriginal(el);
    if (lang === "en") return restoreOriginal(el);
    const key = el.getAttribute("data-i18n");
    const str = t(key);
    if (!str) return;
    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
      el.placeholder = str;
    } else {
      el.textContent = str;
    }
  });

  // atributos (ej. aria-label)
  document.querySelectorAll("[data-i18n-attr]").forEach(el => {
    const items = el.getAttribute("data-i18n-attr").split(",").map(s=>s.trim());
    items.forEach(spec=>{
      const [attr,key] = spec.split(":");
      if (!attr || !key) return;
      const attrKey = `data-i18n-original-${attr}`;
      if (!el.hasAttribute(attrKey)) el.setAttribute(attrKey, el.getAttribute(attr) || "");
      if (lang === "en") {
        el.setAttribute(attr, el.getAttribute(attrKey) || "");
      } else {
        const val = t(key);
        if (val) el.setAttribute(attr, val);
      }
    });
  });

  // bloques con HTML (cookies)
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{
    const spec = el.getAttribute("data-i18n-html"); // "cookies_message|more_info"
    if (!el.hasAttribute("data-i18n-original-html")) {
      el.setAttribute("data-i18n-original-html", el.innerHTML);
    }
    if (lang === "en") {
      el.innerHTML = el.getAttribute("data-i18n-original-html");
    } else {
      const [msgKey,linkKey] = spec.split("|");
      const msg = t(msgKey);
      const linkTxt = t(linkKey);
      el.innerHTML = `${msg} <a href="#cookies">${linkTxt}</a>`;
    }
  });

  // select de tipo de negocio
  const bt = document.getElementById("business-type");
  if (bt) {
    const selValue = bt.value;
    const defOpt = bt.querySelector("option[value='']");
    const optGym = bt.querySelector("option[value='gym']");
    const optTrainer = bt.querySelector("option[value='trainer']");
    const optProvider = bt.querySelector("option[value='provider']");
    const optOther = bt.querySelector("option[value='other']");
    // guarda originales una vez
    [defOpt,optGym,optTrainer,optProvider,optOther].forEach(op=>{
      if (op && !op.hasAttribute("data-i18n-original"))
        op.setAttribute("data-i18n-original", op.textContent);
    });
    if (lang === "en") {
      [defOpt,optGym,optTrainer,optProvider,optOther].forEach(op=>{
        if (op) op.textContent = op.getAttribute("data-i18n-original");
      });
    } else {
      if (defOpt) defOpt.textContent = t("form_bt_placeholder");
      if (optGym) optGym.textContent = t("bt_gym");
      if (optTrainer) optTrainer.textContent = t("bt_trainer");
      if (optProvider) optProvider.textContent = t("bt_provider");
      if (optOther) optOther.textContent = t("bt_other");
    }
    bt.value = selValue;
  }

  // footer rights (solo texto dentro del span)
  const rightsSpan = document.querySelector(".footer-bottom p span");
  if (rightsSpan) {
    storeOriginal(rightsSpan);
    if (lang === "en") restoreOriginal(rightsSpan);
    else rightsSpan.textContent = t("rights_reserved");
  }

  // placeholders del formulario (aseguramos también)
  [["name","form_name"],["email","form_email"],["phone","form_phone"]].forEach(([id,key])=>{
    const el = document.getElementById(id);
    if (!el) return;
    if (!el.hasAttribute("data-i18n-orig-ph")) el.setAttribute("data-i18n-orig-ph", el.placeholder || "");
    if (lang === "en") el.placeholder = el.getAttribute("data-i18n-orig-ph");
    else el.placeholder = t(key);
  });

  // botón de idioma
  setBtnLabel(lang);
  // atributo lang en <html>
  document.documentElement.setAttribute("lang", lang);
}

// 5) Init
document.addEventListener("DOMContentLoaded", () => {
  // Marcamos elementos con data-i18n una única vez
  addI18nAttributes();

  // Lenguaje inicial
  const saved = localStorage.getItem("language");
  const initial = saved || "en"; // EN por defecto (tu HTML está en inglés)
  applyLanguage(initial);

  // Toggle de idioma
  const toggle = document.getElementById("language-toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      const curr = localStorage.getItem("language") || "en";
      const next = curr === "en" ? "es" : "en";
      localStorage.setItem("language", next);
      applyLanguage(next);
    });
  }
});
