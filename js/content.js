// Textos de la página de inicio e interfaz, en español (es) e inglés (en)
window.PYRAMID = [
  { lvl: 4, ids: ["process-cloud"], es: ["Nube y datos", "Digital Solutions"], en: ["Cloud and data", "Digital Solutions"] },
  { lvl: 3, ids: ["dcs-y-scada", "dnv-synergi"], es: ["Supervisión y análisis", "Advanced Solutions"], en: ["Supervision and analytics", "Advanced Solutions"] },
  { lvl: 2, ids: ["control-industrial", "gabinetes-y-tableros"], es: ["Control", "Control Solutions"], en: ["Control", "Control Solutions"] },
  { lvl: 1, ids: ["instrumentacion-de-campo", "instrumentacion-de-procesos", "discflo"], es: ["Medición y campo", "Field Solutions"], en: ["Measurement and field", "Field Solutions"] },
  { lvl: 0, ids: ["adsorbentes-honeywell-uop", "equipos-de-laboratorio"], es: ["Proceso y laboratorio", "Chemical Solutions"], en: ["Process and laboratory", "Chemical Solutions"] }
];
window.SERVICE_ID = "ingenieria-y-servicios";

// Planta interactiva: x,y en una escena de 1200 x 600
window.PLANT = [
  { id: "process-cloud", x: 1010, y: 92, es: "Datos del proceso en la nube", en: "Process data in the cloud" },
  { id: "dcs-y-scada", x: 196, y: 300, es: "Sala de control: DCS y SCADA", en: "Control room: DCS and SCADA" },
  { id: "tableros-modsys", x: 352, y: 392, es: "Tablero de control MODSYS", en: "MODSYS control panel" },
  { id: "wireless", x: 478, y: 146, es: "Red inalámbrica One Wireless", en: "One Wireless network" },
  { id: "radar-de-no-contacto", x: 640, y: 206, es: "Nivel por radar en el tanque", en: "Radar level on the tank" },
  { id: "transmisores-de-presion-absoluta-y-manometrica", x: 800, y: 418, es: "Presión en la línea", en: "Line pressure" },
  { id: "medidores-masicos-coriolis", x: 900, y: 452, es: "Flujo másico coriolis", en: "Coriolis mass flow" },
  { id: "transmisores-de-temperatura-de-campo", x: 1000, y: 418, es: "Temperatura de campo", en: "Field temperature" },
  { id: "bombas-de-disco-discflo", x: 720, y: 488, es: "Bombeo de fluidos difíciles", en: "Pumping difficult fluids" },
  { id: "actuadores-electricos-herculine", x: 1092, y: 436, es: "Actuador de válvula", en: "Valve actuator" },
  { id: "que-son-los-adsorbentes", x: 1110, y: 262, es: "Torre de adsorbentes", en: "Adsorbent tower" },
  { id: "equipos-de-laboratorio", x: 80, y: 420, es: "Laboratorio de control de calidad", en: "Quality control laboratory" },
  { id: "sensores-versatilis-para-equipos-rotativos", x: 630, y: 470, es: "Vibración del motor", en: "Motor vibration" },
  { id: "dnv-synergi", x: 1150, y: 520, es: "Ducto y red de distribución", en: "Pipeline and distribution network" }
];

// Logos de clientes para la tira animada (archivos en img/clientes/)
window.CLIENTS = [
  ["ecopetrol.png", "Ecopetrol"], ["geopark.svg", "GeoPark"], ["hocol.png", "Hocol"], ["grantierra.svg", "Gran Tierra Energy"],
  ["ab-proyectos.png", "AB Proyectos S.A."], ["hidrocasanare.png", "Hidrocasanare"], ["cenit.png", "Cenit"], ["celsia.svg", "Celsia"],
  ["vestolit.svg", "Vestolit"], ["softys.png", "Softys"], ["esenttia.webp", "Esenttia"], ["parex.svg", "Parex Resources"],
  ["enel.svg", "Enel Codensa"], ["ocensa.svg", "Ocensa"], ["osinergmin.png", "Osinergmin"], ["calidda.png", "Cálidda"], ["surenergy.png", "SurEnergy"], ["worley.png", "Worley"]
];

window.OFFICES = [
  { city: "Bogotá", country: { es: "Colombia", en: "Colombia" }, addr: "Cra. 70B N.º 105-56", q: "Carrera 70B 105-56 Bogotá Colombia", lat: 4.70, lon: -74.08 },
  { city: "Lima", country: { es: "Perú", en: "Peru" }, addr: "Calle José Olaya 129, Of. 1101", q: "Calle José Olaya 129 Miraflores Lima Peru", lat: -12.12, lon: -77.03 },
  { city: "Miami", country: { es: "EE. UU.", en: "USA" }, addr: "8290 NW 14th St, Doral, FL 33126", q: "8290 NW 14th St Doral FL 33126", lat: 25.79, lon: -80.33 }
];

window.TXT = {
  es: {
    nav: ["Inicio", "Soluciones", "Planta", "Videos", "Sedes", "Contacto"],
    search: "Buscar producto, norma o variable…", searchShort: "Buscar…", searchNone: "Sin resultados para", lang: "EN",
    heroK: "Presentación general 2026 · Bogotá, Perú y Miami",
    heroT: "Automatización, medición y optimización",
    heroP: "Integramos su planta por niveles: del proceso y el instrumento hasta la nube.",
    pyrT: "Soluciones para cada nivel de su planta", pyrP: "Toque un nivel para ver los equipos y sistemas que trabajan en él.",
    heroCta: "Hablemos de su proceso", heroCta2: "Recorrer la planta",
    level: "Nivel", allLevels: "Engineering & Service acompaña todos los niveles",
    stats: [[2008, "año de fundación", 0], [18, "años en el mercado", 0], [3, "sedes: Bogotá, Perú y Miami", 0], [3, "certificaciones ISO", 0]],
    valueT: "Con la mira puesta en sus necesidades",
    value: ["Equipos y soluciones confiables", "Más productividad de su base instalada", "Menores costos de mantenimiento", "Soporte técnico de talla mundial", "Foco en lo que hace exitoso su negocio"],
    timeT: "Desde 2008, al lado de la industria de procesos",
    time: [["2008", "Nacemos con válvulas y bombas para la industria de procesos."], ["Después", "Sumamos automatización, medición y sistemas de información con Honeywell."], ["2020", "Channel Partner of the Year en Modular Systems, otorgado por Honeywell PMC."], ["Hoy", "Simulación, soluciones digitales, adsorbentes y laboratorio."]],
    clientsT: "Empresas que confían en nosotros",
    clientsP: ["Oil & gas, energía, química, consumo masivo y servicios públicos, en Colombia y Perú.", "Trabajamos con cliente final, firmas de ingeniería y fabricantes de maquinaria."],
    brandsT: "Marcas que integramos en cada nivel",
    brands: [["Digital Solutions", "Process Cloud, desarrollo propio"], ["Advanced Solutions", "Honeywell Experion LX y HS, DNV Synergi"], ["Control Solutions", "Honeywell ControlEdge y HC900, Weidmüller, Rittal"], ["Field Solutions", "Honeywell, Discflo"], ["Chemical Solutions", "Honeywell UOP, Infitek"]],
    certT: "Certificaciones y reconocimientos",
    certs: [["ISO 9001:2015", "Gestión de la calidad, certificado por Bureau Veritas"], ["ISO 14001:2015", "Gestión ambiental, certificado por Bureau Veritas"], ["ISO 45001:2018", "Seguridad y salud en el trabajo, certificado por Bureau Veritas"]],
    partnerT: "Honeywell Platinum IA Channel Partner",
    partnerP: "Nos permite suministrar, programar e integrar sistemas de control y supervisión Honeywell. Reconocidos como Channel Partner of the Year 2020 en Modular Systems por Honeywell PMC.",
    howT: "Cómo trabajamos con usted",
    how: [["Entendemos su proceso", "Visita técnica y levantamiento de la necesidad en sitio."], ["Proponemos", "Ingeniería básica y oferta técnica y económica a la medida."], ["Ejecutamos", "Suministro, ensamble de tableros, integración y pruebas FAT y SAT."], ["Acompañamos", "Puesta en marcha, capacitación, repuestos y soporte técnico."]],
    plantT: "Recorra una planta", plantP: "Toque cada punto para ver el equipo o la solución que trabaja allí.",
    videoT: "Véalos en funcionamiento", videoP: "Videos de los fabricantes que representamos. Se cargan al tocar.", videoOpen: "Abrir en YouTube",
    officeT: "Hablemos de su proceso", officeMap: "Ver en Google Maps",
    formT: "Solicite información o una cotización", formP: "Cuéntenos qué necesita y un ingeniero le responde.",
    f: { name: "Nombre", company: "Empresa", email: "Correo", phone: "Teléfono", country: "País", product: "Producto o solución de interés", msg: "Mensaje", send: "Enviar solicitud", sending: "Enviando…" },
    formOk: "Gracias. Recibimos su solicitud y le contactaremos pronto.",
    formMail: "Se abrió su programa de correo con el mensaje listo. Si no se abrió, copie el texto y envíelo a",
    formErr: "No se pudo enviar. Escríbanos directamente a", copy: "Copiar", copied: "Copiado",
    home: "Inicio", menu: "Soluciones", see: "Ver", explore: "Explorar", children: "En esta sección",
    quote: "Cotizar este producto", pdf: "Descargar ficha PDF", share: "Compartir / QR", video: "Video", gallery: "Ampliar imagen",
    shareT: "Comparta esta ficha", shareP: "Escanee el código o copie el link.", shareNoUrl: "Configure siteUrl en js/config.js para que el QR apunte al link público.",
    pdfFail: "Su navegador no permitió imprimir desde aquí. Abra el brochure en su propia pestaña e intente de nuevo.",
    call: "Llamar", mail: "Correo", wa: "WhatsApp", back: "Volver", close: "Cerrar", zoom: "Acercar",
    foot: "Process Solutions SAS · Automatización, medición y optimización"
  },
  en: {
    nav: ["Home", "Solutions", "Plant", "Videos", "Offices", "Contact"],
    search: "Search a product, standard or variable…", searchShort: "Search…", searchNone: "No results for", lang: "ES",
    heroK: "Company overview 2026 · Bogotá, Peru and Miami",
    heroT: "Automation, measurement and optimization",
    heroP: "We integrate your plant level by level: from the process and the instrument up to the cloud.",
    pyrT: "Solutions for every level of your plant", pyrP: "Tap a level to see the equipment and systems that work there.",
    heroCta: "Let's talk about your process", heroCta2: "Tour the plant",
    level: "Level", allLevels: "Engineering & Service supports every level",
    stats: [[2008, "year founded", 0], [18, "years in the market", 0], [3, "offices: Bogotá, Peru and Miami", 0], [3, "ISO certifications", 0]],
    valueT: "Focused on your needs",
    value: ["Reliable equipment and solutions", "More productivity from your installed base", "Lower maintenance costs", "World-class technical support", "Focus on what makes your business succeed"],
    timeT: "Since 2008, alongside the process industry",
    time: [["2008", "We started with valves and pumps for the process industry."], ["Then", "We added automation, measurement and information systems with Honeywell."], ["2020", "Channel Partner of the Year in Modular Systems, awarded by Honeywell PMC."], ["Today", "Simulation, digital solutions, adsorbents and laboratory."]],
    clientsT: "Companies that trust us",
    clientsP: ["Oil & gas, energy, chemicals, consumer goods and utilities, in Colombia and Peru.", "We work with end users, engineering firms and machine builders."],
    brandsT: "Brands we integrate at every level",
    brands: [["Digital Solutions", "Process Cloud, in-house development"], ["Advanced Solutions", "Honeywell Experion LX and HS, DNV Synergi"], ["Control Solutions", "Honeywell ControlEdge and HC900, Weidmüller, Rittal"], ["Field Solutions", "Honeywell, Discflo"], ["Chemical Solutions", "Honeywell UOP, Infitek"]],
    certT: "Certifications and awards",
    certs: [["ISO 9001:2015", "Quality management, certified by Bureau Veritas"], ["ISO 14001:2015", "Environmental management, certified by Bureau Veritas"], ["ISO 45001:2018", "Occupational health and safety, certified by Bureau Veritas"]],
    partnerT: "Honeywell Platinum IA Channel Partner",
    partnerP: "Allows us to supply, program and integrate Honeywell control and supervision systems. Named Channel Partner of the Year 2020 in Modular Systems by Honeywell PMC.",
    howT: "How we work with you",
    how: [["We understand your process", "On-site technical visit and needs assessment."], ["We propose", "Basic engineering and a tailored technical and commercial offer."], ["We deliver", "Supply, panel assembly, integration, FAT and SAT."], ["We support", "Commissioning, training, spare parts and technical support."]],
    plantT: "Tour a plant", plantP: "Tap each point to see the equipment or solution working there.",
    videoT: "See them in action", videoP: "Videos from the manufacturers we represent. They load when tapped.", videoOpen: "Open on YouTube",
    officeT: "Let's talk about your process", officeMap: "View on Google Maps",
    formT: "Request information or a quote", formP: "Tell us what you need and an engineer will get back to you.",
    f: { name: "Name", company: "Company", email: "Email", phone: "Phone", country: "Country", product: "Product or solution of interest", msg: "Message", send: "Send request", sending: "Sending…" },
    formOk: "Thank you. We received your request and will contact you soon.",
    formMail: "Your email program opened with the message ready. If it did not open, copy the text and send it to",
    formErr: "It could not be sent. Write to us directly at", copy: "Copy", copied: "Copied",
    home: "Home", menu: "Solutions", see: "View", explore: "Explore", children: "In this section",
    quote: "Request a quote", pdf: "Download PDF sheet", share: "Share / QR", video: "Video", gallery: "Enlarge image",
    shareT: "Share this page", shareP: "Scan the code or copy the link.", shareNoUrl: "Set siteUrl in js/config.js so the QR points to the public link.",
    pdfFail: "Your browser did not allow printing here. Open the brochure in its own tab and try again.",
    call: "Call", mail: "Email", wa: "WhatsApp", back: "Back", close: "Close", zoom: "Zoom",
    foot: "Process Solutions SAS · Automation, measurement and optimization"
  }
};
