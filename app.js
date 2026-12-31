const STRIPE_CHECKOUT_URLS = {
  standard: "https://buy.stripe.com/cNifZhbdEeACg6Sczf73G04",
  premium: "https://buy.stripe.com/5kQ28r81sfEG8EqgPv73G06"
};

const STRIPE_CHECKOUT_READY = {
  standard: true,
  premium: true
};

const MARIA_AUDIO_CLIPS = {
  en: {
    welcome: "assets/audio/maria-welcome.mp3",
    vehicle: "assets/audio/maria-vehicle-selected.mp3",
    "vehicle-g550": "assets/audio/maria-vehicle-g550.mp3",
    "vehicle-porsche-911": "assets/audio/maria-vehicle-porsche-911.mp3",
    "vehicle-bmw-m5": "assets/audio/maria-vehicle-bmw-m5.mp3",
    "vehicle-range-rover-sport": "assets/audio/maria-vehicle-range-rover-sport.mp3",
    "vehicle-cadillac-escalade": "assets/audio/maria-vehicle-cadillac-escalade.mp3",
    "vehicle-lexus-lx600": "assets/audio/maria-vehicle-lexus-lx600.mp3",
    confirm: "assets/audio/maria-confirm-details.mp3",
    consent: "assets/audio/maria-consent-payment.mp3",
    handoff: "assets/audio/maria-handoff-ready.mp3"
  },
  es: {
    welcome: "assets/audio/maria-welcome-es.mp3",
    vehicle: "assets/audio/maria-vehicle-selected-es.mp3",
    "vehicle-g550": "assets/audio/maria-vehicle-g550-es.mp3",
    "vehicle-porsche-911": "assets/audio/maria-vehicle-porsche-911-es.mp3",
    "vehicle-bmw-m5": "assets/audio/maria-vehicle-bmw-m5-es.mp3",
    "vehicle-range-rover-sport": "assets/audio/maria-vehicle-range-rover-sport-es.mp3",
    "vehicle-cadillac-escalade": "assets/audio/maria-vehicle-cadillac-escalade-es.mp3",
    "vehicle-lexus-lx600": "assets/audio/maria-vehicle-lexus-lx600-es.mp3",
    confirm: "assets/audio/maria-confirm-details-es.mp3",
    consent: "assets/audio/maria-consent-payment-es.mp3",
    handoff: "assets/audio/maria-handoff-ready-es.mp3"
  }
};

const translations = {
  en: {
    pageTitle: "Alpha Platinum Auto Broker | Premium Vehicle Procurement Concierge",
    metaDescription: "Alpha Platinum Auto Broker helps buyers source premium U.S. vehicles, with a focus on Georgia and expansion into South Florida under development.",
    brandSmall: "Auto Broker",
    nav: ["Showroom", "Custom Sourcing", "Process", "Standards", "About", "Contact"],
    refundPolicy: "Refund Policy",
    refundPolicyNewTab: "Refund Policy (opens in a new tab)",
    refundSummary: "Concierge fee refunds: 70% if we cannot present a qualifying vehicle by the end of the agreed search period due to availability. 50% if you cancel during active sourcing before accepting a qualifying match or authorizing dealer handoff.",
    heroEyebrow: "Rowtronic LLC DBA",
    heroCopy: "A vehicle sourcing concierge and virtual showroom for buyers seeking premium U.S. vehicles. Our sourcing focus is Georgia, with expansion into South Florida under development.",
    browseShowroom: "Browse Showroom",
    tellUs: "Tell Us What You Want",
    regionLabels: ["Primary sourcing lanes", "Expansion lane", "Buyer support"],
    regionTitles: ["Georgia Vehicle Sourcing", "South Florida Expansion", "International Intake + Export Coordination"],
    atlWidget: {
      label: "ATL operations desk",
      time: "Atlanta local time",
      weather: "ATL weather watch",
      status: "Desk status",
      statusText: "Monitoring buyer requests",
      unavailable: "Weather unavailable"
    },
    showroomEyebrow: "Virtual Showroom",
    showroomTitle: "Featured sourcing opportunities",
    opportunityEyebrow: "Curated Sourcing Opportunities",
    showroomDisclaimer: "The showroom displays example specifications for your search. The selling dealer confirms availability, pricing, and the VIN of any vehicle offered.",
    weeklyTitle: "Featured Sourcing Targets",
    weeklyCopy: "These examples show the kinds of vehicles we can search for on request. The selling dealer confirms availability and final pricing for any match.",
    weeklyBadge: "Sourcing Example",
    weeklyMileage: "Target maximum mileage",
    weeklyRequest: "Request a Similar Vehicle",
    weeklyMariaNote: (vehicle) => `I am interested in sourcing a ${vehicle.year} ${vehicle.make} ${vehicle.model}.`,
    aboutEyebrow: "Built From Real Service Experience",
    aboutTitle: "A concierge desk for serious vehicle buyers",
    aboutCopy: "Alpha Platinum Auto Broker was registered in Georgia in 2023 after years of seeing the same opportunity: overseas buyers want access to premium U.S. vehicles, but they need a trustworthy local process to help find, verify, and coordinate the right deal.",
    founderSummary: "Founder Background",
    founderCopy1: "The foundation is more than 25 years of customer service, logistics, field support, and dispatch experience across New York, South Florida, and Atlanta. That includes bus operations with Adirondack and New York Transit in Albany, nine years as a Dish Network installer and lead technician in South Florida, and more than 16 years as a technician and dispatcher with Prime Rangers Inc. in Atlanta.",
    founderCopy2: "The idea began in 2018 with a conversation near Atlanta’s airport about helping international buyers source U.S. vehicles.",
    lanesTitle: "Sourcing Lanes",
    lanesCopy1: "We focus on Georgia and are exploring sourcing options in South Florida.",
    lanesCopy2: "We confirm dealer participation and vehicle availability for each request.",
    sourceEyebrow: "Custom Procurement Intake",
    sourceTitle: "Tell us what you’re looking for",
    sourceCopy: "Prepare a request with your vehicle preferences, budget, destination, and timing. Send it to Alpha Platinum for review so the team can confirm the search scope and service fee with you.",
    currentTier: "Estimated concierge service fee only",
    feeBoundary: "Vehicle price, shipping, taxes, title, dealer, customs, and export costs are separate.",
    standardConcierge: "Standard Concierge",
    premiumConcierge: "Premium Concierge",
    labels: {
      fullName: "Full name",
      email: "Email",
      phone: "WhatsApp / phone",
      country: "Destination country",
      year: "Vehicle year",
      make: "Vehicle make",
      model: "Vehicle model",
      budget: "Budget in USD",
      mileage: "Maximum mileage",
      color: "Preferred exterior color",
      customColor: "Custom color",
      destination: "Destination port / city",
      timeline: "Purchase timeline",
      tier: "Concierge service tier",
      specs: "Must-have specs"
    },
    placeholders: {
      fullName: "Client name",
      email: "name@example.com",
      phone: "+1 678 387 0355",
      model: "Select or type model",
      customColor: "Type preferred color",
      destination: "Lagos, Dubai, Accra, Kingston",
      specs: "Trim, engine, interior color, title preference, shipping needs..."
    },
    selects: {
      country: "Select destination country",
      year: "Select year",
      make: "Select make",
      budget: "Select range",
      mileage: "Select mileage",
      color: "Select color",
      timeline: "Select timing",
      mileageOptions: ["Under 15,000 mi", "Under 25,000 mi", "Under 40,000 mi", "Under 60,000 mi", "Flexible"],
      timelineOptions: ["Ready now", "Within 14 days", "Within 30 days", "Researching options"],
      tierOptions: ["Standard Concierge - $699 service fee only", "Premium Concierge - $1,499 service fee only"]
    },
    tierDefault: "Standard Concierge applies to budgets of $20,000–$34,999. The service fee is separate from vehicle and third-party costs.",
    tierPremiumDetected: "Premium Concierge applies to $35K-$120K requests and premium sourcing criteria.",
    tierManual: "Fee lane is calculated from the intake details.",
    tierShowroom: "Showroom vehicle is pre-classified for premium concierge sourcing.",
    tierReasons: {
      premiumMake: (make) => `${make} is treated as a premium/luxury make`,
      premiumModel: (model) => `${model} is a premium or specialty model`,
      budget: "target budget is $35K or higher",
      lowMileage: "newer low-mileage search requires tighter sourcing",
      export: "international destination requires export-minded coordination"
    },
    eligibilityLegend: "Buyer eligibility confirmations",
    eligibilityAge: "I confirm the buyer is 18 years of age or older.",
    eligibilityBank: "I confirm the buyer has a valid bank account or approved payment method for vehicle purchase funds.",
    eligibilityId: "I confirm the buyer has valid government identification, such as a passport or valid driver's license.",
    eligibilityPrivacy: "I agree to the website Terms and acknowledge the Privacy Notice, and I consent to contact about this request.",
    eligibilityNote: "Destination selection does not guarantee export approval. Final eligibility depends on U.S. export requirements, sanctions screening, destination-country import rules, and licensed dealer documentation.",
    legalReview: "Review:",
    privacyNotice: "Privacy Notice",
    termsOfUse: "Terms of Use",
    startIntake: "Prepare request",
    resetIntake: "Reset",
    processEyebrow: "Concierge Sourcing Process",
    processTitle: "From dream vehicle to serious sourcing request",
    steps: [
      ["Choose the target", "Choose a target specification profile from our showroom or submit your custom year, make, model, budget, and destination."],
      ["Confirm the request", "We review the vehicle goal, buyer readiness, destination, and sourcing level before active work begins."],
      ["Search real options", "Alpha Platinum checks available dealer inventory and presents serious options for the buyer to review."],
      ["Coordinate next steps", "The team supports communication, inspection questions, dealer handoff, and logistics guidance."]
    ],
    standardsEyebrow: "Trust & Transaction Standards",
    standardsTitle: "Clear roles. Documented handoffs. No hidden promises.",
    standardsCopy: "Our process is designed to give buyers, dealers, payment providers, and logistics teams a clear record of what Alpha Platinum does—and what remains with licensed third parties.",
    standardsCards: [
      ["Published business identity", "Alpha Platinum Auto Broker operates as a DBA of Rowtronic LLC, with published business contact information and a defined operations contact."],
      ["Transparent service boundaries", "Concierge fees are separate from vehicle price, dealer charges, shipping, taxes, title, customs, and export costs."],
      ["Secure payment boundary", "Card details belong only in secure Stripe checkout. Maria and the public intake never ask buyers to submit card or bank credentials."],
      ["Reference-based handoff", "Each prepared request receives an APAB Lead ID so the buyer request, payment reference, and team review can be matched."]
    ],
    businessEyebrow: "Business Registry",
    dba: "DBA:",
    email: "Email:",
    phone: "Phone:",
    address: "Address:",
    operationsManager: "Operations Manager:",
    operationsCell: "Operations Cell:",
    disclosureTitle: "Corporate & logistics disclosures",
    disclosureCopy: [
      "Alpha Platinum Auto Broker operates as a DBA of Rowtronic LLC. Our service focuses on buyer intake, vehicle sourcing support, procurement coordination, dealer communication, and logistics guidance.",
      "Alpha Platinum provides independent sourcing support. The licensed selling dealer confirms vehicle availability and final sale terms.",
      "Alpha Platinum Auto Broker does not directly sell, finance, title, or export vehicles. Final vehicle sale terms, title documentation, taxes, fees, dealer paperwork, export documentation, sanctions screening, destination import eligibility, and customs requirements are handled by the licensed selling dealer and applicable third-party providers."
    ],
    footer: "© 2026 Rowtronic LLC. Alpha Platinum Auto Broker DBA. Independent vehicle procurement concierge.",
    poweredBy: "Powered by Rowtronic LLC | Custom Web Design & AI Receptionist Agents | +1 (404) 664-1309",
    inventoryLabels: {
      mileage: "Mileage",
      price: "Price",
      port: "Nearest port",
      tier: "Tier",
      premium: "Premium",
      standard: "Standard",
      request: "Source Similar Target Spec",
      targetBadge: "Sourcing Target Example",
      verify: "Verify",
      source: "Source"
    },
    intakeHandoff: {
      title: "Review and send your request",
      draft: "Request draft",
      email: "Open email draft",
      checkout: "Continue to Stripe",
      prepared: (leadId) => `Lead ID ${leadId}. Open the draft and press Send in your email app, or copy the request and send it to rowtronicconsulting@gmail.com.`,
      paymentReady: "After the team confirms the service scope and refund terms, use the Stripe link to pay the concierge fee. Stripe receives your Lead ID. Send the vehicle request separately.",
      paymentPending: "Online checkout is currently unavailable for this request. The team can follow up about payment after reviewing your request."
    }
  },
  es: {
    pageTitle: "Alpha Platinum Auto Broker | Conserje de Procuración de Vehículos Premium",
    metaDescription: "Alpha Platinum Auto Broker ayuda a localizar vehículos premium de EE. UU. con enfoque en Georgia y planes de expansión al sur de Florida.",
    brandSmall: "Auto Broker",
    nav: ["Showroom", "Búsqueda Personalizada", "Proceso", "Estándares", "Acerca", "Contacto"],
    refundPolicy: "Política de reembolsos",
    refundPolicyNewTab: "Política de reembolsos (se abre en otra pestaña)",
    refundSummary: "Reembolsos de la tarifa de conserjería: 70% si no podemos presentar un vehículo que cumpla los criterios antes de que venza el plazo acordado por falta de disponibilidad. 50% si cancelas durante la búsqueda activa antes de aceptar un vehículo que cumpla los criterios o autorizar la remisión al concesionario.",
    heroEyebrow: "Rowtronic LLC DBA",
    heroCopy: "Sala de exhibición virtual y servicio de búsqueda de vehículos premium de EE. UU. Nos enfocamos en Georgia y exploramos opciones en el sur de Florida.",
    browseShowroom: "Ver Showroom",
    tellUs: "Dinos Qué Buscas",
    regionLabels: ["Rutas principales", "Ruta de expansión", "Soporte al comprador"],
    regionTitles: ["Búsqueda de vehículos en Georgia", "Expansión al sur de Florida", "Solicitudes internacionales y coordinación de exportación"],
    atlWidget: {
      label: "Mesa de operaciones ATL",
      time: "Hora local de Atlanta",
      weather: "Clima ATL",
      status: "Estado del desk",
      statusText: "Monitoreando solicitudes",
      unavailable: "Clima no disponible"
    },
    showroomEyebrow: "Showroom Virtual",
    showroomTitle: "Oportunidades destacadas de búsqueda",
    opportunityEyebrow: "Oportunidades Curadas",
    showroomDisclaimer: "La sala de exhibición muestra ejemplos de especificaciones para tu búsqueda. El concesionario vendedor confirma la disponibilidad, el precio y el VIN de cada vehículo ofrecido.",
    weeklyTitle: "Vehículos destacados para tu búsqueda",
    weeklyCopy: "Estos ejemplos muestran los tipos de vehículos que podemos buscar por encargo. El concesionario vendedor confirma la disponibilidad y el precio final de cada opción.",
    weeklyBadge: "Ejemplo de búsqueda",
    weeklyMileage: "Millaje máximo objetivo",
    weeklyRequest: "Solicitar un vehículo similar",
    weeklyMariaNote: (vehicle) => `Me interesa buscar un ${vehicle.year} ${vehicle.make} ${vehicle.model}.`,
    aboutEyebrow: "Construido Desde Experiencia Real de Servicio",
    aboutTitle: "Un escritorio conserje para compradores serios",
    aboutCopy: "Alpha Platinum Auto Broker fue registrado en Georgia en 2023 después de años viendo la misma oportunidad: compradores internacionales quieren acceso a vehículos premium de EE. UU., pero necesitan un proceso local confiable para ayudar a encontrar, verificar y coordinar la compra correcta.",
    founderSummary: "Historia del Fundador",
    founderCopy1: "La base es más de 25 años de experiencia en servicio al cliente, logística, soporte de campo y despacho en Nueva York, el sur de Florida y Atlanta. Incluye operaciones de autobús con Adirondack y New York Transit en Albany, nueve años como instalador y técnico líder de Dish Network en el sur de Florida, y más de 16 años como técnico y despachador con Prime Rangers Inc. en Atlanta.",
    founderCopy2: "La idea surgió en 2018 de una conversación cerca del aeropuerto de Atlanta sobre cómo ayudar a compradores internacionales a localizar vehículos de EE. UU.",
    lanesTitle: "Rutas de Búsqueda",
    lanesCopy1: "Nos enfocamos en Georgia y exploramos opciones de búsqueda en el sur de Florida.",
    lanesCopy2: "Confirmamos la participación del concesionario y la disponibilidad de los vehículos para cada solicitud.",
    sourceEyebrow: "Intake de Procuración Personalizada",
    sourceTitle: "Dinos qué vehículo buscas",
    sourceCopy: "Prepara una solicitud con tus preferencias, presupuesto, destino y plazo. Envíala a Alpha Platinum para que el equipo confirme contigo el alcance de la búsqueda y la tarifa del servicio.",
    currentTier: "Tarifa estimada de servicio concierge solamente",
    feeBoundary: "Precio del vehículo, envío, impuestos, título, dealer, aduana y costos de exportación son separados.",
    standardConcierge: "Concierge Estándar",
    premiumConcierge: "Concierge Premium",
    labels: {
      fullName: "Nombre completo",
      email: "Correo electrónico",
      phone: "WhatsApp / teléfono",
      country: "País de destino",
      year: "Año del vehículo",
      make: "Marca del vehículo",
      model: "Modelo del vehículo",
      budget: "Presupuesto en USD",
      mileage: "Millaje máximo",
      color: "Color exterior preferido",
      customColor: "Color personalizado",
      destination: "Puerto / ciudad de destino",
      timeline: "Tiempo de compra",
      tier: "Nivel de servicio concierge",
      specs: "Especificaciones importantes"
    },
    placeholders: {
      fullName: "Nombre del cliente",
      email: "nombre@ejemplo.com",
      phone: "+1 678 387 0355",
      model: "Selecciona o escribe el modelo",
      customColor: "Escribe el color preferido",
      destination: "Lagos, Dubái, Acra, Kingston",
      specs: "Versión, motor, color interior, preferencia de título, necesidades de envío..."
    },
    selects: {
      country: "Selecciona país de destino",
      year: "Selecciona año",
      make: "Selecciona marca",
      budget: "Selecciona rango",
      mileage: "Selecciona millaje",
      color: "Selecciona color",
      timeline: "Selecciona tiempo",
      mileageOptions: ["Menos de 15,000 mi", "Menos de 25,000 mi", "Menos de 40,000 mi", "Menos de 60,000 mi", "Flexible"],
      timelineOptions: ["Listo ahora", "Dentro de 14 días", "Dentro de 30 días", "Investigando opciones"],
      tierOptions: ["Concierge Estándar - $699 tarifa de servicio solamente", "Concierge Premium - $1,499 tarifa de servicio solamente"]
    },
    tierDefault: "Concierge Estándar aplica a presupuestos de $20,000 a $34,999. La tarifa es independiente del precio del vehículo y de los costos de terceros.",
    tierPremiumDetected: "Concierge Premium aplica a solicitudes de $35K-$120K y criterios de búsqueda premium.",
    tierManual: "La tarifa se calcula con los detalles del intake.",
    tierShowroom: "Este vehículo del showroom está preclasificado para conserje premium.",
    tierReasons: {
      premiumMake: (make) => `${make} se trata como una marca premium/de lujo`,
      premiumModel: (model) => `${model} es un modelo premium o especializado`,
      budget: "el presupuesto objetivo es $35K o más",
      lowMileage: "una búsqueda reciente con bajo millaje requiere búsqueda más precisa",
      export: "el destino internacional requiere coordinación enfocada en exportación"
    },
    eligibilityLegend: "Confirmaciones de elegibilidad del comprador",
    eligibilityAge: "Confirmo que el comprador tiene 18 años de edad o más.",
    eligibilityBank: "Confirmo que el comprador tiene una cuenta bancaria válida o método de pago aprobado para los fondos de compra del vehículo.",
    eligibilityId: "Confirmo que el comprador tiene identificación gubernamental válida, como pasaporte o licencia de conducir válida.",
    eligibilityPrivacy: "Acepto los Términos del sitio, reconozco el Aviso de Privacidad y autorizo el contacto sobre esta solicitud.",
    eligibilityNote: "Seleccionar un destino no garantiza aprobación de exportación. La elegibilidad final depende de requisitos de exportación de EE. UU., revisión de sanciones, reglas de importación del país destino y documentación del concesionario autorizado.",
    legalReview: "Revisar:",
    privacyNotice: "Aviso de Privacidad",
    termsOfUse: "Términos de Uso",
    startIntake: "Preparar solicitud",
    resetIntake: "Limpiar",
    processEyebrow: "Proceso de Busqueda Concierge",
    processTitle: "Del vehiculo sonado a una solicitud seria",
    steps: [
      ["Elige el objetivo", "Elige un perfil de especificación objetivo del showroom o envía tu año, marca, modelo, presupuesto y destino personalizado."],
      ["Confirma la solicitud", "Revisamos el objetivo, preparacion del comprador, destino y nivel de busqueda antes de comenzar."],
      ["Buscamos opciones reales", "Alpha Platinum revisa inventario disponible de dealers y presenta opciones serias para el comprador."],
      ["Coordinamos proximos pasos", "El equipo apoya comunicacion, preguntas de inspeccion, handoff al dealer y orientacion logistica."]
    ],
    standardsEyebrow: "Estándares de Confianza y Transacción",
    standardsTitle: "Roles claros. Entregas documentadas. Sin promesas ocultas.",
    standardsCopy: "Nuestro proceso brinda a compradores, concesionarios, proveedores de pago y equipos logísticos un registro claro de lo que hace Alpha Platinum y de lo que permanece con terceros autorizados.",
    standardsCards: [
      ["Identidad comercial publicada", "Alpha Platinum Auto Broker opera como DBA de Rowtronic LLC, con información pública de contacto comercial y un contacto de operaciones definido."],
      ["Límites transparentes del servicio", "Las tarifas concierge son separadas del precio del vehículo, cargos del concesionario, envío, impuestos, título, aduana y exportación."],
      ["Límite seguro de pago", "Los datos de tarjeta pertenecen únicamente al checkout seguro de Stripe. Maria y el intake público nunca solicitan credenciales bancarias ni de tarjeta."],
      ["Entrega con referencia", "Cada solicitud preparada recibe un Lead ID de APAB para relacionar la solicitud, la referencia de pago y la revisión del equipo."]
    ],
    businessEyebrow: "Registro Comercial",
    dba: "DBA:",
    email: "Correo:",
    phone: "Teléfono:",
    address: "Dirección:",
    operationsManager: "Gerente de Operaciones:",
    operationsCell: "Celular de Operaciones:",
    disclosureTitle: "Divulgaciones corporativas y logísticas",
    disclosureCopy: [
      "Alpha Platinum Auto Broker opera como DBA de Rowtronic LLC. Nuestro servicio se enfoca en intake de compradores, soporte de búsqueda de vehículos, coordinación de procuración, comunicación con concesionarios y orientación logística.",
      "Alpha Platinum ofrece apoyo independiente de búsqueda. El concesionario vendedor autorizado confirma la disponibilidad y las condiciones finales de venta.",
      "Alpha Platinum Auto Broker no vende, financia, titula ni exporta vehículos directamente. Los términos finales de venta, documentación de título, impuestos, cargos, documentos del concesionario, documentación de exportación, revisión de sanciones, elegibilidad de importación del destino y requisitos de aduana son manejados por el concesionario autorizado y proveedores terceros aplicables."
    ],
    footer: "© 2026 Rowtronic LLC. Alpha Platinum Auto Broker DBA. Conserje independiente de procuración vehicular.",
    poweredBy: "Desarrollado por Rowtronic LLC | Diseño Web Personalizado y Agentes Recepcionistas con IA | +1 (404) 664-1309",
    inventoryLabels: {
      mileage: "Millaje",
      price: "Precio",
      port: "Puerto cercano",
      tier: "Nivel",
      premium: "Premium",
      standard: "Estándar",
      request: "Buscar Spec Similar",
      targetBadge: "Ejemplo de Búsqueda",
      verify: "Verificar",
      source: "Buscar"
    },
    intakeHandoff: {
      title: "Revisa y envía tu solicitud",
      draft: "Borrador de solicitud",
      email: "Abrir borrador de correo",
      checkout: "Continuar a Stripe",
      prepared: (leadId) => `ID de solicitud ${leadId}. Abre el borrador y pulsa Enviar en tu aplicación de correo, o copia la solicitud y envíala a rowtronicconsulting@gmail.com.`,
      paymentReady: "Cuando el equipo confirme el alcance del servicio y las condiciones de reembolso, utiliza el enlace de Stripe para pagar la tarifa. Stripe recibe el ID. Envía la solicitud del vehículo por separado.",
      paymentPending: "El pago en línea no está disponible para esta solicitud. El equipo puede contactarte sobre el pago después de revisar tu solicitud."
    }
  }
};

const mariaTranslations = {
  en: {
    launcher: "Chat with Maria",
    nudge: "Need help choosing? I can prepare your request.",
    kicker: "Maria · AI concierge assistant",
    title: "Need help choosing?",
    message: "Maria can collect your vehicle request and prepare it clearly for the Alpha Platinum team.",
    stateReady: "Ready",
    stateCollecting: "Collecting details",
    stateCheckout: "Checkout ready",
    stateTeam: "Team review",
    stateConsent: "Consent needed",
    stateConfirming: "Confirming details",
    stateVerifying: "Verifying buyer details",
    stateHandoff: "Handoff ready",
    nameLabel: "Full name",
    vehicleLabel: "Message Maria",
    editVehicle: "Edit vehicle request",
    vehiclePlaceholder: "I’m looking for a 2024 Mercedes-Benz G-Class",
    conversationLabel: "Conversation with Maria",
    send: "Send",
    stopAudio: "Stop audio",
    destinationLabel: "Destination",
    budgetLabel: "Budget in USD",
    addressLabel: "Destination city or port",
    mileageLabel: "Maximum mileage",
    timelineLabel: "Timeline",
    contactLabel: "Email or WhatsApp",
    questionLabel: "Anything else Maria should add?",
    confirmTitle: "Confirm buyer details",
    confirmLabel: "The buyer name and destination details look correct.",
    consentLabel: "I consent to Alpha Platinum / Rowtronic contacting me about this request and acknowledge the Privacy Notice.",
    prepareButton: "Prepare buyer request",
    mainIntake: "Open full intake",
    speak: "Play Maria intro",
    speakUnavailable: "Maria voice coming soon",
    reset: "Reset",
    close: "Close Maria assistant",
    checkoutButton: "Continue to secure website checkout",
    checkoutButtonPending: "Premium checkout setup pending",
    paymentNote: "This is the concierge service fee only. It does not include vehicle price, shipping, taxes, customs, title, dealer, or export costs. Maria does not collect card details in chat.",
    leadLabel: "Lead ID:",
    initialReply: "Welcome to Alpha Platinum. I'm Maria, your AI concierge. Tell me what vehicle you want and I will help build your buyer packet.",
    consentReply: "I can prepare the request, but I need your consent before Alpha Platinum / Rowtronic can contact you about it.",
    guardrailReply: "I do not want to guess on that. I can add your question to the buyer request and have the Alpha Platinum team follow up with the right answer.",
    readyReply: "You are in the right place. I will prepare this clearly for the Alpha Platinum team.",
    checkoutReply: "Send your request using email or WhatsApp. After the team confirms the scope and refund terms, use Stripe to pay the service fee with this Lead ID.",
    checkoutPendingReply: "The Premium Concierge payment link is being updated. Your buyer packet is ready, and the team can send the correct secure payment link.",
    resetReply: "Maria is reset. Tell me what vehicle you want to source.",
    voiceUnavailable: "Audio didn’t play. You can continue by text.",
      nextPrompts: {
        name: "May I have the buyer's full name first?",
        vehicle: "What vehicle should I help you find?",
        destination: "What destination country should I prepare this for?",
        address: "Please add the destination city or port.",
        budget: "What budget range should I note in USD?",
        mileage: "What maximum mileage should I use for the search?",
        contact: "What email or WhatsApp should the team use for follow-up?",
        question: "Any trim, color, title, shipping, or timing details I should add?",
        confirm: "Please review the buyer name and destination details before I prepare the packet.",
        consent: "Please confirm consent so Alpha Platinum / Rowtronic can follow up about this request.",
        ready: "I have the core details. Review the packet and press Prepare buyer request when ready."
      },
      noExtraNotes: "No extra notes",
      stepLabel: (current, total) => `Step ${current} of ${total}`,
      confirmLine: (name, address) => `Let me confirm the spelling of the buyer name: ${name || "the buyer"}. I have the address or destination details as: ${address || "not provided yet"}.`,
      confirmSummary: (data) => `Buyer: ${data.name || "[missing]"} | Vehicle: ${data.vehicle || "[missing]"} | Destination: ${data.destination || "[missing]"} | Details: ${data.address || "[missing]"}`,
    packetReady: (leadId, tierLabel, fee) => `Your buyer packet is ready. Reference number ${leadId}. Based on your request, this looks like ${tierLabel} with a ${fee} concierge service fee. Use this Lead ID as your payment reference. Vehicle price, shipping, taxes, customs, title, dealer, and export costs are separate.`,
    handoffEmail: "Email request",
    handoffWhatsApp: "Open WhatsApp",
    emailInstructions: "Choose your email service, review the request, then press Send there. If no draft opens, copy the request below.",
    openGmail: "Open Gmail",
    openMailApp: "Open email app",
    copyRequest: "Copy full request",
    reviewEmail: "Review full email",
    emailDraftNotice: "Your request has not been sent by this page. Review it and press Send in your email service. If the draft is missing details, copy the full request below.",
    emailCopied: "Full email copied. Paste it into a message to rowtronicconsulting@gmail.com, then press Send.",
    emailCopyFallback: "Select and copy the full email below, then paste it into your email service and send it to rowtronicconsulting@gmail.com.",
    back: "Back",
    next: "Next",
    conversationGreeting: "Welcome to Alpha Platinum. I can help prepare your buyer packet before the team reviews it.",
    conversationVehicle: (vehicle) => `I see you selected the ${vehicle.year} ${vehicle.make} ${vehicle.model}. I will help shape this into a clean request.`,
    vehicleReply: (vehicle) => `I can help you request the ${vehicle.year} ${vehicle.make} ${vehicle.model}. Add your destination, budget, mileage, timeline, and contact details when ready.`,
    audioLabels: {
      welcome: "Play Maria intro",
      vehicle: "Play vehicle intro",
      confirm: "Play confirmation prompt",
      consent: "Play consent note",
      handoff: "Play handoff note"
    },
    voiceGreeting: (vehicle) => vehicle
      ? `Hi, I'm Maria. I can help prepare a request for the ${vehicle.year} ${vehicle.make} ${vehicle.model}.`
      : "Hi, I'm Maria. I can help prepare your vehicle request for the Alpha Platinum team."
  },
  es: {
    launcher: "Chat con Maria",
    nudge: "Necesitas ayuda? Puedo preparar tu solicitud.",
    kicker: "Maria · Asistente virtual con IA",
    title: "Necesitas ayuda?",
    message: "Maria puede recopilar tu solicitud de vehiculo y prepararla claramente para el equipo de Alpha Platinum.",
    stateReady: "Lista",
    stateCollecting: "Recopilando datos",
    stateCheckout: "Checkout listo",
    stateTeam: "Revision del equipo",
    stateConsent: "Falta consentimiento",
    stateConfirming: "Confirmando datos",
    stateVerifying: "Verificando datos",
    stateHandoff: "Handoff listo",
    nameLabel: "Nombre completo",
    vehicleLabel: "Escribe a Maria",
    editVehicle: "Editar vehículo",
    vehiclePlaceholder: "Busco un Mercedes-Benz G-Class 2024",
    conversationLabel: "Conversación con Maria",
    send: "Enviar",
    stopAudio: "Detener audio",
    destinationLabel: "Destino",
    budgetLabel: "Presupuesto en USD",
    addressLabel: "Ciudad o puerto de destino",
    mileageLabel: "Millaje maximo",
    timelineLabel: "Tiempo",
    contactLabel: "Email o WhatsApp",
    questionLabel: "Algo mas que Maria deba agregar?",
    confirmTitle: "Confirmar datos del comprador",
    confirmLabel: "El nombre del comprador y los detalles de destino se ven correctos.",
    consentLabel: "Acepto que Alpha Platinum / Rowtronic me contacte sobre esta solicitud y reconozco el Aviso de Privacidad.",
    prepareButton: "Preparar solicitud",
    mainIntake: "Abrir intake completo",
    speak: "Reproducir intro de Maria",
    speakUnavailable: "Voz de Maria proximamente",
    reset: "Limpiar",
    close: "Cerrar asistente Maria",
    checkoutButton: "Continuar al checkout seguro",
    checkoutButtonPending: "Checkout Premium pendiente",
    paymentNote: "Esta es solo la tarifa de servicio concierge. No incluye precio del vehículo, envío, impuestos, aduana, título, dealer ni costos de exportación. Maria no recopila datos de tarjeta en el chat.",
    leadLabel: "ID de solicitud:",
    initialReply: "Bienvenido a Alpha Platinum. Soy Maria, tu conserje AI. Dime que vehiculo buscas y te ayudo a preparar el paquete del comprador.",
    consentReply: "Puedo preparar la solicitud, pero necesito tu consentimiento antes de que Alpha Platinum / Rowtronic pueda contactarte.",
    guardrailReply: "No quiero adivinar esa respuesta. Puedo agregar tu pregunta a la solicitud para que el equipo de Alpha Platinum responda correctamente.",
    readyReply: "Estas en el lugar correcto. Preparare esto claramente para el equipo de Alpha Platinum.",
    checkoutReply: "Envía tu solicitud por correo o WhatsApp. Cuando el equipo confirme el alcance y las condiciones de reembolso, usa Stripe para pagar la tarifa con este ID.",
    checkoutPendingReply: "El enlace de pago de Concierge Premium se esta actualizando. Tu paquete de comprador esta listo y el equipo puede enviar el enlace seguro correcto.",
    resetReply: "Maria fue reiniciada. Dime que vehiculo quieres buscar.",
    voiceUnavailable: "El audio no se reprodujo. Puedes continuar por texto.",
      nextPrompts: {
        name: "Puedo tener el nombre completo del comprador?",
        vehicle: "Que vehiculo quieres que busque?",
        destination: "Para que pais de destino preparo esto?",
        address: "Indica la ciudad o el puerto de destino.",
        budget: "Que presupuesto en USD debo anotar?",
        mileage: "Que millaje maximo debo usar para la busqueda?",
        contact: "Que email o WhatsApp debe usar el equipo para seguimiento?",
        question: "Hay version, color, titulo, envio o tiempo que debo agregar?",
        confirm: "Revisa el nombre del comprador y los detalles de destino antes de preparar el paquete.",
        consent: "Confirma el consentimiento para que Alpha Platinum / Rowtronic pueda dar seguimiento.",
        ready: "Tengo los datos principales. Revisa el paquete y presiona Preparar solicitud cuando estes listo."
      },
      noExtraNotes: "Sin notas adicionales",
      stepLabel: (current, total) => `Paso ${current} de ${total}`,
      confirmLine: (name, address) => `Permiteme confirmar la ortografia del comprador: ${name || "el comprador"}. Tengo la direccion o detalles de destino como: ${address || "no indicado todavia"}.`,
      confirmSummary: (data) => `Comprador: ${data.name || "[falta]"} | Vehiculo: ${data.vehicle || "[falta]"} | Destino: ${data.destination || "[falta]"} | Detalles: ${data.address || "[falta]"}`,
    packetReady: (leadId, tierLabel, fee) => `Tu paquete de comprador esta listo. Referencia ${leadId}. Segun tu solicitud, parece ${tierLabel} con una tarifa de servicio concierge de ${fee}. Usa este Lead ID como referencia de pago. Precio del vehículo, envío, impuestos, aduana, título, dealer y exportación son costos separados.`,
    handoffEmail: "Enviar solicitud por correo",
    handoffWhatsApp: "Abrir WhatsApp",
    emailInstructions: "Elige tu servicio de correo, revisa la solicitud y pulsa Enviar allí. Si no se abre un borrador, copia la solicitud de abajo.",
    openGmail: "Abrir Gmail",
    openMailApp: "Abrir app de correo",
    copyRequest: "Copiar solicitud completa",
    reviewEmail: "Revisar correo completo",
    emailDraftNotice: "Esta página no ha enviado tu solicitud. Revísala y pulsa Enviar en tu servicio de correo. Si faltan datos en el borrador, copia la solicitud completa de abajo.",
    emailCopied: "Correo completo copiado. Pégalo en un mensaje a rowtronicconsulting@gmail.com y pulsa Enviar.",
    emailCopyFallback: "Selecciona y copia el correo completo de abajo. Pégalo en tu servicio de correo y envíalo a rowtronicconsulting@gmail.com.",
    back: "Atras",
    next: "Siguiente",
    conversationGreeting: "Bienvenido a Alpha Platinum. Puedo ayudarte a preparar el paquete del comprador antes de que el equipo lo revise.",
    conversationVehicle: (vehicle) => `Veo que seleccionaste el ${vehicle.year} ${vehicle.make} ${vehicle.model}. Te ayudare a convertirlo en una solicitud clara.`,
    vehicleReply: (vehicle) => `Puedo ayudarte a solicitar el ${vehicle.year} ${vehicle.make} ${vehicle.model}. Agrega destino, presupuesto, millaje, tiempo y contacto cuando estes listo.`,
    audioLabels: {
      welcome: "Reproducir intro de Maria",
      vehicle: "Reproducir intro del vehiculo",
      confirm: "Reproducir confirmacion",
      consent: "Reproducir nota de consentimiento",
      handoff: "Reproducir nota de handoff"
    },
    voiceGreeting: (vehicle) => vehicle
      ? `Hola, soy Maria. Puedo ayudarte a preparar una solicitud para el ${vehicle.year} ${vehicle.make} ${vehicle.model}.`
      : "Hola, soy Maria. Puedo ayudarte a preparar tu solicitud de vehiculo para el equipo de Alpha Platinum."
  }
};

let currentLanguage = "en";

const destinationCountries = [
  "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
  "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi",
  "Cabo Verde", "Cambodia", "Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Costa Rica", "Cote d'Ivoire", "Croatia", "Cyprus", "Czech Republic",
  "Democratic Republic of the Congo", "Denmark", "Djibouti", "Dominica", "Dominican Republic",
  "Ecuador", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia",
  "Fiji", "Finland", "France",
  "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana",
  "Haiti", "Honduras", "Hungary",
  "Iceland", "India", "Indonesia", "Iraq", "Ireland", "Israel", "Italy",
  "Jamaica", "Japan", "Jordan",
  "Kazakhstan", "Kenya", "Kiribati", "Kosovo", "Kuwait", "Kyrgyzstan",
  "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Liechtenstein", "Lithuania", "Luxembourg",
  "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania", "Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique",
  "Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Macedonia", "Norway",
  "Oman",
  "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Poland", "Portugal",
  "Qatar",
  "Republic of the Congo", "Romania", "Rwanda",
  "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Suriname", "Sweden", "Switzerland",
  "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Tuvalu",
  "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay", "Uzbekistan",
  "Vanuatu", "Vatican City", "Vietnam",
  "Yemen",
  "Zambia", "Zimbabwe"
];

const vehicleMakes = [
  { make: "Acura", premium: true, models: ["Integra", "MDX", "RDX", "TLX", "ZDX"] },
  { make: "Alfa Romeo", premium: true, models: ["Giulia", "Stelvio", "Tonale"] },
  { make: "Aston Martin", premium: true, models: ["DB12", "DBX", "Vantage"] },
  { make: "Audi", premium: true, models: ["A3", "A4", "A5", "A6", "A7", "A8", "Q3", "Q5", "Q7", "Q8", "RS 5", "RS 6", "e-tron"] },
  { make: "Bentley", premium: true, models: ["Bentayga", "Continental GT", "Flying Spur"] },
  { make: "BMW", premium: true, models: ["3 Series", "4 Series", "5 Series", "7 Series", "8 Series", "M3", "M4", "M5", "X3", "X5", "X6", "X7", "XM"] },
  { make: "Buick", premium: false, models: ["Enclave", "Encore GX", "Envision", "Envista"] },
  { make: "Cadillac", premium: true, models: ["CT4", "CT5", "Escalade", "Escalade ESV", "LYRIQ", "XT4", "XT5", "XT6"] },
  { make: "Chevrolet", premium: false, models: ["Blazer", "Camaro", "Colorado", "Corvette", "Equinox", "Malibu", "Silverado", "Suburban", "Tahoe", "Trailblazer", "Traverse"] },
  { make: "Chrysler", premium: false, models: ["300", "Pacifica", "Voyager"] },
  { make: "Dodge", premium: false, models: ["Challenger", "Charger", "Durango", "Hornet"] },
  { make: "Ferrari", premium: true, models: ["296", "812", "F8", "Purosangue", "Roma", "SF90"] },
  { make: "Fiat", premium: false, models: ["500e"] },
  { make: "Ford", premium: false, models: ["Bronco", "Edge", "Escape", "Expedition", "Explorer", "F-150", "F-250", "Mustang", "Ranger"] },
  { make: "Genesis", premium: true, models: ["G70", "G80", "G90", "GV60", "GV70", "GV80"] },
  { make: "GMC", premium: false, models: ["Acadia", "Canyon", "Hummer EV", "Savana", "Sierra", "Terrain", "Yukon"] },
  { make: "Honda", premium: false, models: ["Accord", "Civic", "CR-V", "HR-V", "Odyssey", "Passport", "Pilot", "Ridgeline"] },
  { make: "Hyundai", premium: false, models: ["Elantra", "Ioniq 5", "Ioniq 6", "Kona", "Palisade", "Santa Fe", "Sonata", "Tucson"] },
  { make: "Infiniti", premium: true, models: ["Q45", "Q50", "Q60", "QX50", "QX55", "QX60", "QX80"] },
  { make: "Jaguar", premium: true, models: ["E-PACE", "F-PACE", "F-TYPE", "I-PACE", "XF"] },
  { make: "Jeep", premium: false, models: ["Cherokee", "Compass", "Gladiator", "Grand Cherokee", "Grand Wagoneer", "Wagoneer", "Wrangler"] },
  { make: "Kia", premium: false, models: ["Carnival", "EV6", "EV9", "K5", "Seltos", "Sorento", "Sportage", "Telluride"] },
  { make: "Lamborghini", premium: true, models: ["Aventador", "Huracan", "Revuelto", "Urus"] },
  { make: "Land Rover", premium: true, models: ["Defender", "Discovery", "Discovery Sport", "Range Rover", "Range Rover Sport", "Range Rover Velar"] },
  { make: "Lexus", premium: true, models: ["ES", "GX", "IS", "LC", "LS", "LX", "NX", "RC", "RX", "TX", "UX"] },
  { make: "Lincoln", premium: true, models: ["Aviator", "Corsair", "Nautilus", "Navigator"] },
  { make: "Lucid", premium: true, models: ["Air", "Gravity"] },
  { make: "Maserati", premium: true, models: ["Ghibli", "Grecale", "GranTurismo", "Levante", "MC20", "Quattroporte"] },
  { make: "Mazda", premium: false, models: ["CX-30", "CX-5", "CX-50", "CX-70", "CX-90", "Mazda3", "MX-5 Miata"] },
  { make: "McLaren", premium: true, models: ["570S", "720S", "750S", "Artura", "GT"] },
  { make: "Mercedes-Benz", premium: true, models: ["A-Class", "C-Class", "E-Class", "G 550", "G-Class", "GLA", "GLB", "GLC", "GLE", "GLS", "S-Class", "SL", "AMG GT"] },
  { make: "Mini", premium: false, models: ["Clubman", "Convertible", "Cooper", "Countryman"] },
  { make: "Mitsubishi", premium: false, models: ["Eclipse Cross", "Mirage", "Outlander", "Outlander Sport"] },
  { make: "Nissan", premium: false, models: ["Altima", "Armada", "Frontier", "Kicks", "Maxima", "Murano", "Pathfinder", "Rogue", "Sentra", "Titan", "Z"] },
  { make: "Polestar", premium: true, models: ["Polestar 2", "Polestar 3", "Polestar 4"] },
  { make: "Porsche", premium: true, models: ["718", "911", "Cayenne", "Macan", "Panamera", "Taycan"] },
  { make: "Ram", premium: false, models: ["1500", "2500", "3500", "ProMaster"] },
  { make: "Rivian", premium: true, models: ["R1S", "R1T"] },
  { make: "Rolls-Royce", premium: true, models: ["Cullinan", "Ghost", "Phantom", "Spectre"] },
  { make: "Subaru", premium: false, models: ["Ascent", "BRZ", "Crosstrek", "Forester", "Impreza", "Legacy", "Outback", "WRX"] },
  { make: "Tesla", premium: true, models: ["Cybertruck", "Model 3", "Model S", "Model X", "Model Y"] },
  { make: "Toyota", premium: false, models: ["4Runner", "Camry", "Corolla", "Crown", "Grand Highlander", "Highlander", "Land Cruiser", "Prius", "RAV4", "Sequoia", "Sienna", "Tacoma", "Tundra"] },
  { make: "Volkswagen", premium: false, models: ["Arteon", "Atlas", "Golf GTI", "Golf R", "ID.4", "Jetta", "Taos", "Tiguan"] },
  { make: "Volvo", premium: true, models: ["C40", "EX30", "EX90", "S60", "S90", "V60", "XC40", "XC60", "XC90"] },
  { make: "Other / Not listed", premium: false, models: [] }
];

const premiumModelTerms = [
  "amg", "blackwing", "corvette", "escalade", "g 550", "g-class", "grand wagoneer", "gt-r", "hellcat", "land cruiser",
  "m3", "m4", "m5", "m8", "maybach", "navigator", "platinum", "q45", "qx55", "qx60", "qx80", "range rover", "raptor",
  "rs", "s-class", "shelby", "supra", "trackhawk", "trx", "urus", "wagoneer", "911"
];

const vehicleColors = [
  "Black", "White", "Pearl White", "Silver", "Gray", "Charcoal", "Blue", "Navy Blue", "Red", "Burgundy", "Green", "Brown",
  "Beige", "Gold", "Orange", "Yellow", "Purple", "Matte Black", "Satin Gray", "Two-tone", "Flexible", "Other / write in"
];

const featuredVehicleAudio = new Map([
  ["2023 Mercedes-Benz G 550", "vehicle-g550"],
  ["2022 Porsche 911 Carrera", "vehicle-porsche-911"],
  ["2021 BMW M5 Competition", "vehicle-bmw-m5"]
]);

const featuredTargets = (window.featuredSourcingTargets ?? [])
  .filter((target) => Number.isInteger(target?.year)
    && typeof target.make === "string" && target.make.trim()
    && typeof target.model === "string" && target.model.trim()
    && Number.isInteger(target.maxMileage) && target.maxMileage > 0
    && typeof target.note?.en === "string" && target.note.en.trim()
    && typeof target.note?.es === "string" && target.note.es.trim())
  .slice(0, 3)
  .map((target) => ({
    ...target,
    mileage: `${target.maxMileage.toLocaleString("en-US")} mi`,
    tier: "premium",
    audioClip: featuredVehicleAudio.get(`${target.year} ${target.make} ${target.model}`)
  }));

const sourcingOpportunities = [
  {
    year: 2024,
    make: "Range Rover",
    model: "Sport",
    mileage: "Under 15,000 mi",
    price: "Sourcing target",
    port: "Miami / Port Everglades",
    status: "Source",
    tier: "premium",
    audioClip: "vehicle-range-rover-sport",
    note: "Target profile for buyers looking for a newer luxury SUV."
  },
  {
    year: 2023,
    make: "Cadillac",
    model: "Escalade",
    mileage: "Under 25,000 mi",
    price: "Sourcing target",
    port: "Client destination",
    status: "Source",
    tier: "premium",
    audioClip: "vehicle-cadillac-escalade",
    note: "Large SUV target for executive transport, family, and export buyers."
  },
  {
    year: 2022,
    make: "Lexus",
    model: "LX 600",
    mileage: "Under 30,000 mi",
    price: "Sourcing target",
    port: "Client destination",
    status: "Source",
    tier: "premium",
    audioClip: "vehicle-lexus-lx600",
    note: "Reliability-focused luxury SUV target with international buyer appeal."
  }
];

const grid = document.querySelector("#inventoryGrid");
const weeklyGrid = document.querySelector("#weeklyGrid");
const intakeForm = document.querySelector("#intakeForm");
const intakeResetTab = document.querySelector("#intakeResetTab");
const countrySelect = document.querySelector("#country");
const vehicleYearSelect = document.querySelector("#vehicleYear");
const vehicleMakeSelect = document.querySelector("#vehicleMake");
const vehicleModelInput = document.querySelector("#vehicleModel");
const modelOptions = document.querySelector("#modelOptions");
const budgetSelect = document.querySelector("#budget");
const maxMileageSelect = document.querySelector("#maxMileage");
const vehicleColorSelect = document.querySelector("#vehicleColor");
const customColorWrap = document.querySelector("#customColorWrap");
const customColorInput = document.querySelector("#customColor");
const timelineSelect = document.querySelector("#timeline");
const tierSelect = document.querySelector("#tier");
const tierDisplay = document.querySelector("#tierDisplay");
const feeAmount = document.querySelector("#feeAmount");
const feeLabel = document.querySelector("#feeLabel");
const tierReason = document.querySelector("#tierReason");
const formNote = document.querySelector("#formNote");
const intakeHandoff = document.querySelector("#intakeHandoff");
const intakeDraft = document.querySelector("#intakeDraft");
const intakeEmail = document.querySelector("#intakeEmail");
const intakeCheckout = document.querySelector("#intakeCheckout");
const requestEmail = "rowtronicconsulting@gmail.com";
const languageToggle = document.querySelector(".language-toggle");
const atlWidgetLabel = document.querySelector("#atlWidgetLabel");
const atlTimeLabel = document.querySelector("#atlTimeLabel");
const atlWeatherLabel = document.querySelector("#atlWeatherLabel");
const atlStatusLabel = document.querySelector("#atlStatusLabel");
const atlDate = document.querySelector("#atlDate");
const atlTime = document.querySelector("#atlTime");
const atlWeather = document.querySelector("#atlWeather");
const atlStatus = document.querySelector("#atlStatus");
const mariaLauncher = document.querySelector("#mariaLauncher");
const mariaNudge = document.querySelector("#mariaNudge");
const mariaNudgeText = document.querySelector("#mariaNudgeText");
const mariaPopover = document.querySelector("#mariaPopover");
const mariaCard = mariaPopover.querySelector(".maria-widget-card");
const mariaTopBar = mariaCard.querySelector(".maria-top-bar");
const mariaClose = document.querySelector("#mariaClose");
const mariaReset = document.querySelector("#mariaReset");
const mariaWidgetForm = document.querySelector("#mariaWidgetForm");
const mariaWidgetState = document.querySelector("#mariaWidgetState");
const mariaWidgetTitle = document.querySelector("#mariaWidgetTitle");
const mariaWidgetMessage = document.querySelector("#mariaWidgetMessage");
const mariaLeadId = document.querySelector("#mariaLeadId");
const mariaEditVehicle = document.querySelector("#mariaEditVehicle");
const mariaConversation = document.querySelector("#mariaConversation");
const mariaStepLabel = document.querySelector("#mariaStepLabel");
const mariaStepProgress = document.querySelector("#mariaStepProgress");
const mariaReply = document.querySelector("#mariaReply");
const mariaCheckoutPreview = document.querySelector("#mariaCheckoutPreview");
const mariaFeeLane = document.querySelector("#mariaFeeLane");
const mariaFeeAmount = document.querySelector("#mariaFeeAmount");
const mariaCheckoutButton = document.querySelector("#mariaCheckoutButton");
const mariaHandoffActions = document.querySelector("#mariaHandoffActions");
const mariaEmailHandoff = document.querySelector("#mariaEmailHandoff");
const mariaWhatsAppHandoff = document.querySelector("#mariaWhatsAppHandoff");
const mariaEmailOptions = document.querySelector("#mariaEmailOptions");
const mariaGmailHandoff = document.querySelector("#mariaGmailHandoff");
const mariaMailAppHandoff = document.querySelector("#mariaMailAppHandoff");
const mariaCopyRequest = document.querySelector("#mariaCopyRequest");
const mariaEmailDraft = document.querySelector("#mariaEmailDraft");
const mariaEmailDraftDetails = document.querySelector("#mariaEmailDraftDetails");
const mariaEmailStatus = document.querySelector("#mariaEmailStatus");
const mariaMainIntake = document.querySelector("#mariaMainIntake");
const mariaSpeak = document.querySelector("#mariaSpeak");
const mariaConfirmSummary = document.querySelector("#mariaConfirmSummary");
const mariaBack = document.querySelector("#mariaBack");
const mariaNext = document.querySelector("#mariaNext");
const mariaStepPanels = Array.from(document.querySelectorAll("[data-maria-step]"));

let atlWeatherData = null;
let selectedConciergeVehicle = null;
let mariaNudgeTimer = null;
let mariaHasEngaged = false;
let cachedMariaVoices = [];
let currentMariaLeadId = createMariaLeadId();
let mariaStepIndex = 0;
let mariaConversationLog = [];
let mariaAudioPlayer = null;
let mariaAudioClip = "welcome";
let mariaAudioAvailable = false;
let mariaPreparedSummary = "";
let mariaEmailStatusKey = "";
let mariaReturnFocus = null;
let intakeLeadId = "";
let preparedIntakeTier = "";

const mariaStepOrder = ["vehicle", "name", "destination", "address", "mileage", "contact", "question", "confirm", "consent"];

function t() {
  return translations[currentLanguage];
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function setAllText(selector, values) {
  document.querySelectorAll(selector).forEach((node, index) => {
    if (values[index]) node.textContent = values[index];
  });
}

function setPlaceholder(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.placeholder = value;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function setOptionText(select, index, value) {
  if (select?.options[index]) select.options[index].textContent = value;
}

function getWeatherSummary(code) {
  const summaries = {
    en: {
      0: "Clear",
      1: "Mostly clear",
      2: "Partly cloudy",
      3: "Cloudy",
      45: "Fog",
      48: "Fog",
      51: "Light drizzle",
      53: "Drizzle",
      55: "Heavy drizzle",
      61: "Light rain",
      63: "Rain",
      65: "Heavy rain",
      71: "Light snow",
      73: "Snow",
      75: "Heavy snow",
      80: "Light showers",
      81: "Showers",
      82: "Heavy showers",
      95: "Thunderstorms"
    },
    es: {
      0: "Despejado",
      1: "Mayormente despejado",
      2: "Parcialmente nublado",
      3: "Nublado",
      45: "Niebla",
      48: "Niebla",
      51: "Llovizna leve",
      53: "Llovizna",
      55: "Llovizna fuerte",
      61: "Lluvia leve",
      63: "Lluvia",
      65: "Lluvia fuerte",
      71: "Nieve leve",
      73: "Nieve",
      75: "Nieve fuerte",
      80: "Chubascos leves",
      81: "Chubascos",
      82: "Chubascos fuertes",
      95: "Tormentas"
    }
  };

  return summaries[currentLanguage][code] || (currentLanguage === "es" ? "Clima variable" : "Variable weather");
}

function updateAtlantaClock() {
  const now = new Date();
  const locale = currentLanguage === "es" ? "es-US" : "en-US";
  atlDate.textContent = new Intl.DateTimeFormat(locale, {
    timeZone: "America/New_York",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(now);
  atlTime.textContent = new Intl.DateTimeFormat(locale, {
    timeZone: "America/New_York",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: currentLanguage === "en"
  }).format(now);
}

function updateAtlantaWeatherText() {
  if (!atlWeatherData) {
    atlWeather.textContent = t().atlWidget.unavailable;
    return;
  }

  const temp = Math.round(atlWeatherData.temperature);
  atlWeather.textContent = `${temp} F / ${getWeatherSummary(atlWeatherData.code)}`;
}

async function fetchAtlantaWeather() {
  try {
    const response = await fetch("https://api.open-meteo.com/v1/forecast?latitude=33.749&longitude=-84.388&current=temperature_2m,weather_code&temperature_unit=fahrenheit&timezone=America%2FNew_York");
    if (!response.ok) throw new Error("Weather request failed");
    const data = await response.json();
    atlWeatherData = {
      temperature: data.current.temperature_2m,
      code: data.current.weather_code
    };
    updateAtlantaWeatherText();
  } catch (error) {
    atlWeather.textContent = t().atlWidget.unavailable;
  }
}

function renderVehicleCards(vehicles, featured = false) {
  const copy = t();
  const labels = copy.inventoryLabels;
  return vehicles.map((vehicle, index) => {
    const badge = featured ? copy.weeklyBadge : labels.targetBadge;
    const mileageLabel = featured ? copy.weeklyMileage : labels.mileage;
    const requestLabel = featured ? copy.weeklyRequest : labels.request;
    const note = featured ? vehicle.note[currentLanguage] : vehicle.note;
    const opportunitySpecs = featured ? "" : `
          <div>${labels.price}<strong>${escapeHtml(vehicle.price)}</strong></div>
          <div>${labels.port}<strong>${escapeHtml(vehicle.port)}</strong></div>
          <div>${labels.tier}<strong>${vehicle.tier === "premium" ? labels.premium : labels.standard}</strong></div>`;
    return `
    <article class="vehicle-card">
      <div class="vehicle-visual">
        <strong>${badge}</strong>
      </div>
      <div class="vehicle-body">
        <div class="vehicle-title">
          <h3>${escapeHtml(`${vehicle.year} ${vehicle.make} ${vehicle.model}`)}</h3>
          ${featured ? "" : `<span class="status">${vehicle.status === "Verify" ? labels.verify : labels.source}</span>`}
        </div>
        <div class="spec-list">
          <div>${mileageLabel}<strong>${escapeHtml(vehicle.mileage)}</strong></div>${opportunitySpecs}
        </div>
        <p class="vehicle-note">${escapeHtml(note)}</p>
        <div class="card-actions">
          <button class="button secondary" type="button" data-index="${index}">${requestLabel}</button>
        </div>
      </div>
    </article>
  `;
  }).join("");
}

function renderInventory() {
  const copy = t();
  weeklyGrid.innerHTML = renderVehicleCards(featuredTargets, true);
  grid.innerHTML = renderVehicleCards(sourcingOpportunities);
  setText("#weeklyTitle", copy.weeklyTitle);
  setText("#weeklyCopy", copy.weeklyCopy);
}

function renderCountries() {
  const options = destinationCountries
    .map((country) => `<option value="${country}">${country}</option>`)
    .join("");
  countrySelect.insertAdjacentHTML("beforeend", options);
}

function renderMakes() {
  const options = vehicleMakes
    .map((item) => `<option value="${item.make}">${item.make}</option>`)
    .join("");
  vehicleMakeSelect.insertAdjacentHTML("beforeend", options);
}

function renderColors() {
  const options = vehicleColors
    .map((color) => `<option value="${color}">${color}</option>`)
    .join("");
  vehicleColorSelect.insertAdjacentHTML("beforeend", options);
}

function renderModels(make) {
  const selected = vehicleMakes.find((item) => item.make === make);
  modelOptions.innerHTML = selected
    ? selected.models.map((model) => `<option value="${model}"></option>`).join("")
    : "";
}

function getSelectedColor(data) {
  const color = data.get("vehicleColor");
  if (color === "Other / write in") {
    return data.get("customColor") || "Other color not provided";
  }
  return color || "Not selected";
}

function getBudgetMinimum(value) {
  if (!value) return 0;
  if (value.includes("$120,000+")) return 120000;
  const match = value.match(/\$([\d,]+)/);
  return match ? Number(match[1].replace(/,/g, "")) : 0;
}

function evaluateTier() {
  const make = vehicleMakeSelect.value;
  const model = vehicleModelInput.value.trim();
  const year = Number(vehicleYearSelect.value);
  const budgetMinimum = getBudgetMinimum(budgetSelect.value);
  const mileage = maxMileageSelect.value === "any" ? Number.POSITIVE_INFINITY : Number(maxMileageSelect.value || 0);
  const selectedMake = vehicleMakes.find((item) => item.make === make);
  const modelText = model.toLowerCase();
  const reasons = [];
  const reasonCopy = t().tierReasons;

  if (budgetMinimum > 0) {
    if (budgetMinimum >= 35000) {
      reasons.push(reasonCopy.budget);
      if (selectedMake?.premium) reasons.push(reasonCopy.premiumMake(make));
      if (premiumModelTerms.some((term) => modelText.includes(term))) reasons.push(reasonCopy.premiumModel(model));
      if (year >= 2023 && mileage <= 25000) reasons.push(reasonCopy.lowMileage);
      if (countrySelect.value && countrySelect.value !== "United States") reasons.push(reasonCopy.export);
      return { tier: "premium", reason: reasons.join("; ") };
    }

    return { tier: "standard", reason: t().tierDefault };
  }

  if (selectedMake?.premium) reasons.push(reasonCopy.premiumMake(make));
  if (premiumModelTerms.some((term) => modelText.includes(term))) reasons.push(reasonCopy.premiumModel(model));
  if (year >= 2023 && budgetMinimum >= 35000 && mileage <= 25000) reasons.push(reasonCopy.lowMileage);
  if (countrySelect.value && countrySelect.value !== "United States") reasons.push(reasonCopy.export);

  return {
    tier: reasons.length ? "premium" : "standard",
    reason: reasons.length ? reasons.join("; ") : t().tierDefault
  };
}

function setTier(tier, reason = "") {
  const premium = tier === "premium";
  const laneText = premium ? t().selects.tierOptions[1] : t().selects.tierOptions[0];
  feeAmount.textContent = premium ? "$1,499" : "$699";
  feeLabel.textContent = premium ? t().premiumConcierge : t().standardConcierge;
  tierSelect.value = tier;
  if (tierDisplay) tierDisplay.value = laneText;
  tierReason.textContent = reason || (premium ? t().tierPremiumDetected : t().tierDefault);
}

function mariaCopy() {
  return mariaTranslations[currentLanguage] || mariaTranslations.en;
}

function createMariaLeadId() {
  const datePart = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date()).replace(/-/g, "");
  const sequence = Array.from(crypto.getRandomValues(new Uint8Array(6)), (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `APAB-${datePart}-${sequence}`;
}

function isMariaVoicePreviewAvailable() {
  return "speechSynthesis" in window;
}

function mariaAudioLabel(clip = mariaAudioClip) {
  if (mariaAudioPlayer) return mariaCopy().stopAudio;
  if (`${clip}`.startsWith("vehicle-")) return mariaCopy().audioLabels?.vehicle || mariaCopy().speak;
  return mariaCopy().audioLabels?.[clip] || mariaCopy().speak;
}

function mariaAudioSource(clip = mariaAudioClip, language = currentLanguage) {
  const languageClips = MARIA_AUDIO_CLIPS[language] || MARIA_AUDIO_CLIPS.en;
  return languageClips[clip] || languageClips.welcome || MARIA_AUDIO_CLIPS.en.welcome;
}

function setMariaAudioClip(clip) {
  mariaAudioClip = mariaAudioSource(clip) ? clip : "welcome";
  if (mariaAudioAvailable) {
    mariaSpeak.textContent = mariaAudioLabel(mariaAudioClip);
    mariaSpeak.title = mariaAudioLabel(mariaAudioClip);
  }
}

function stopMariaAudio() {
  const player = mariaAudioPlayer;
  if (!player) return;
  mariaAudioPlayer = null;
  player.pause();
  setMariaAudioClip(mariaAudioClip);
}

function setMariaAudioAvailable(available) {
  mariaAudioAvailable = available;
  mariaSpeak.hidden = !available;
  mariaSpeak.disabled = !available;
  mariaSpeak.setAttribute("aria-disabled", String(!available));
  mariaSpeak.textContent = available ? mariaAudioLabel(mariaAudioClip) : mariaCopy().speakUnavailable;
  mariaSpeak.title = available ? mariaAudioLabel(mariaAudioClip) : mariaCopy().voiceUnavailable;
}

async function detectMariaAudio() {
  if (location.protocol === "file:") {
    setMariaAudioAvailable(false);
    return;
  }

  try {
    const manifestResponse = await fetch("assets/audio/maria-voice-manifest.json?v=20260901-vehicle-audio", {
      cache: "no-store"
    });
    if (!manifestResponse.ok) {
      setMariaAudioAvailable(false);
      return;
    }
    const manifest = await manifestResponse.json();
    if (!manifest.audioReady) {
      setMariaAudioAvailable(false);
      return;
    }
    const response = await fetch(`${mariaAudioSource("welcome")}?v=20260901-vehicle-audio`, { method: "HEAD", cache: "no-store" });
    setMariaAudioAvailable(response.ok);
  } catch (error) {
    setMariaAudioAvailable(false);
  }
}

function playMariaAudio(clip = mariaAudioClip) {
  if (!mariaAudioAvailable) return;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  stopMariaAudio();

  const src = mariaAudioSource(clip);
  const player = new Audio(`${src}?v=20260901-vehicle-audio`);
  mariaAudioPlayer = player;
  setMariaAudioClip(clip);
  const finish = (failed = false) => {
    if (mariaAudioPlayer !== player) return;
    stopMariaAudio();
    if (failed) mariaWidgetState.textContent = mariaCopy().voiceUnavailable;
  };
  player.addEventListener("ended", () => finish(), { once: true });
  player.addEventListener("error", () => finish(true), { once: true });
  player.play().catch(() => finish(true));
}

function toggleMariaAudio() {
  if (mariaAudioPlayer) {
    stopMariaAudio();
  } else {
    playMariaAudio();
  }
}

function mariaField(name) {
  return mariaWidgetForm?.elements[name];
}

function setMariaValue(name, value, force = false) {
  const field = mariaField(name);
  if (!field || (!force && field.value)) return;
  field.value = value || "";
}

function getMariaWidgetData() {
  const data = new FormData(mariaWidgetForm);
  return {
    name: `${data.get("name") || ""}`.trim(),
    vehicle: `${data.get("vehicle") || ""}`.trim(),
    destination: `${data.get("destination") || ""}`.trim(),
    address: `${data.get("address") || ""}`.trim(),
    budget: `${data.get("budget") || ""}`.trim(),
    mileage: `${data.get("mileage") || ""}`.trim(),
    timeline: `${data.get("timeline") || ""}`.trim(),
    contact: `${data.get("contact") || ""}`.trim(),
    question: `${data.get("question") || ""}`.trim(),
    confirm: data.get("confirm") === "on",
    consent: data.get("consent") === "on"
  };
}

function mariaStepPrompt(step, data = getMariaWidgetData()) {
  const prompts = mariaCopy().nextPrompts;
  const promptMap = {
    name: prompts.name,
    vehicle: prompts.vehicle,
    destination: prompts.destination,
    address: prompts.address,
    mileage: data.budget ? prompts.mileage : prompts.budget,
    contact: prompts.contact,
    question: prompts.question,
    confirm: `${mariaCopy().confirmLine(data.name, data.address)} ${prompts.confirm}`,
    consent: prompts.consent
  };
  return promptMap[step] || prompts.ready;
}

function isMariaStepComplete(step, data = getMariaWidgetData()) {
  const checks = {
    name: Boolean(data.name),
    vehicle: Boolean(data.vehicle),
    destination: Boolean(data.destination && data.budget),
    address: Boolean(data.address),
    mileage: Boolean(data.mileage && data.timeline),
    contact: Boolean(data.contact),
    question: true,
    confirm: data.confirm,
    consent: data.consent
  };
  return Boolean(checks[step]);
}

function firstIncompleteMariaStep(data = getMariaWidgetData()) {
  const nextStep = mariaStepOrder.find((step) => !isMariaStepComplete(step, data));
  return nextStep || "consent";
}

function stepIndexForMariaStep(step) {
  return Math.max(0, mariaStepOrder.indexOf(step));
}

function setMariaReply(text) {
  mariaReply.lang = currentLanguage;
  mariaReply.textContent = text;
}

function addMariaConversation(role, text) {
  if (!text) return;
  const lastEntry = mariaConversationLog.at(-1);
  if (lastEntry?.role === role && lastEntry.text === text && lastEntry.language === currentLanguage) return;
  mariaConversationLog.push({ role, text, language: currentLanguage });
  const message = document.createElement("p");
  message.className = `maria-message ${role}`;
  if (role === "maria") message.lang = currentLanguage;
  message.textContent = text;
  mariaConversation.append(message);
  mariaConversation.scrollTop = mariaConversation.scrollHeight;
}

function setMariaEngineState(state) {
  const copy = mariaCopy();
  const labels = {
    listening: copy.stateReady,
    qualifying: copy.stateCollecting,
    confirming: copy.stateConfirming,
    verifying: copy.stateVerifying,
    checkout: copy.stateCheckout,
    handoff: copy.stateHandoff,
    consent: copy.stateConsent,
    team: copy.stateTeam
  };
  mariaWidgetState.textContent = labels[state] || copy.stateReady;
  mariaPopover.dataset.mariaState = state;
}

function updateMariaStepControls(activeStep) {
  const copy = mariaCopy();
  mariaBack.disabled = mariaStepIndex === 0;
  mariaNext.textContent = activeStep === "vehicle" ? copy.send
    : activeStep === "consent" ? copy.prepareButton : copy.next;
  mariaNext.classList.toggle("primary", activeStep === "vehicle");
  mariaNext.classList.toggle("secondary", activeStep !== "vehicle");
  mariaStepLabel.textContent = copy.stepLabel(mariaStepIndex + 1, mariaStepOrder.length);
}

function setMariaStep(index, focusField = false) {
  mariaStepIndex = Math.max(0, Math.min(index, mariaStepOrder.length - 1));
  const activeStep = mariaStepOrder[mariaStepIndex];
  mariaEditVehicle.hidden = activeStep === "vehicle";
  mariaStepPanels.forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.mariaStep === activeStep);
  });
  mariaWidgetForm.classList.toggle("is-final-step", activeStep === "consent");
  updateMariaStepControls(activeStep);
  mariaStepProgress.style.width = `${((mariaStepIndex + 1) / mariaStepOrder.length) * 100}%`;
  mariaConfirmSummary.textContent = mariaCopy().confirmSummary(getMariaWidgetData());
  setMariaEngineState(activeStep === "confirm" ? "verifying" : activeStep === "consent" ? "confirming" : "qualifying");
  if (activeStep === "confirm") setMariaAudioClip("confirm");
  else if (activeStep === "consent") setMariaAudioClip("consent");
  else setMariaAudioClip(selectedConciergeVehicle?.audioClip || (selectedConciergeVehicle ? "vehicle" : "welcome"));
  setMariaReply(mariaStepPrompt(activeStep));
  addMariaConversation("maria", mariaStepPrompt(activeStep));
  if (focusField) mariaWidgetForm.querySelector(".is-active :is(input, select, textarea)")?.focus();
}

function advanceMariaStep() {
  const data = getMariaWidgetData();
  const activeStep = mariaStepOrder[mariaStepIndex];
  if (!isMariaStepComplete(activeStep, data) && activeStep !== "question") {
    setMariaReply(mariaStepPrompt(activeStep, data));
    addMariaConversation("maria", mariaReply.textContent);
    mariaWidgetForm.querySelector(".is-active :is(input, select, textarea)")?.focus();
    return;
  }

  if (activeStep === "consent") {
    mariaWidgetForm.requestSubmit();
    return;
  }

  if (activeStep === "vehicle" && selectedConciergeVehicle) {
    const { year, make, model, requestNote } = selectedConciergeVehicle;
    const originalVehicle = `${year} ${make} ${model}`;
    if (data.vehicle !== originalVehicle) {
      stopMariaAudio();
      selectedConciergeVehicle = null;
      mariaWidgetMessage.textContent = mariaCopy().message;
      if ([requestNote, `I am interested in the ${originalVehicle}.`].includes(data.question)) {
        setMariaValue("question", "", true);
      }
    }
  }

  const visitorText = {
    name: data.name,
    vehicle: data.vehicle,
    destination: `${data.destination}${data.budget ? ` / ${data.budget}` : ""}`,
    address: data.address,
    mileage: `${data.mileage}${data.timeline ? ` / ${data.timeline}` : ""}`,
    contact: data.contact,
    question: data.question || mariaCopy().noExtraNotes,
    confirm: mariaCopy().confirmLine(data.name, data.address)
  }[activeStep];
  addMariaConversation("visitor", visitorText);

  const nextIncomplete = firstIncompleteMariaStep(data);
  if (activeStep === "contact" && nextIncomplete === "confirm") {
    setMariaStep(stepIndexForMariaStep("question"), true);
    return;
  }
  const nextIndex = stepIndexForMariaStep(nextIncomplete);
  setMariaStep(nextIndex <= mariaStepIndex ? mariaStepIndex + 1 : nextIndex, true);
}

function mariaPromptForData(data = getMariaWidgetData()) {
  const prompts = mariaCopy().nextPrompts;
  if (!data.vehicle) return prompts.vehicle;
  if (!data.name) return prompts.name;
  if (!data.vehicle) return `${mariaCopy().confirmLine(data.name, data.address)} ${prompts.vehicle}`;
  if (!data.destination) return prompts.destination;
  if (!data.address) return prompts.address;
  if (!data.budget) return prompts.budget;
  if (!data.mileage) return prompts.mileage;
  if (!data.contact) return prompts.contact;
  if (!data.confirm) return `${mariaCopy().confirmLine(data.name, data.address)} ${prompts.confirm}`;
  if (!data.consent) return prompts.consent;
  return `${mariaCopy().confirmLine(data.name, data.address)} ${prompts.ready}`;
}

function mariaTierLabel(tier) {
  return tier === "premium" ? mariaCopy().premiumConcierge || t().premiumConcierge : t().standardConcierge;
}

function mariaTierFee(tier) {
  return tier === "premium" ? "$1,499" : "$699";
}

function buildMariaLeadSummary(data, tier) {
  const tierLabel = mariaTierLabel(tier);
  const fee = mariaTierFee(tier);
  return [
    "ALPHA PLATINUM MARIA BUYER PACKET",
    "",
    `Lead ID: ${currentMariaLeadId}`,
    `Buyer: ${data.name || "[missing]"}`,
    `Contact: ${data.contact || "[missing]"}`,
    `Destination city or port: ${data.address || "[missing]"}`,
    `Vehicle: ${data.vehicle || "[missing]"}`,
    `Destination: ${data.destination || "[missing]"}`,
    `Budget: ${data.budget || "[missing]"}`,
    `Maximum mileage: ${data.mileage || "[missing]"}`,
    `Timeline: ${data.timeline || "[missing]"}`,
    `Customer notes: ${data.question || "None provided"}`,
    `Likely tier: ${tierLabel}`,
    `Concierge service fee only: ${fee}`,
    `Buyer details verified by visitor: ${data.confirm ? "yes" : "missing"}`,
    `Consent: ${data.consent ? "confirmed" : "missing"}`,
    "",
    `Maria confirmation: ${mariaCopy().confirmLine(data.name, data.address)}`,
    "Payment boundary: Maria routes to approved website Stripe checkout and never collects card details in chat.",
    "Dealer sales team review: final price, availability, dealer paperwork, title, export, customs, taxes, and finance questions."
  ].join("\n");
}

function buildStripeCheckoutUrl(tier, { leadId = "", email = "" } = {}) {
  if (!STRIPE_CHECKOUT_READY[tier]) return "";
  const checkoutUrl = STRIPE_CHECKOUT_URLS[tier];
  if (!checkoutUrl) return "";
  const url = new URL(checkoutUrl);
  if (leadId) url.searchParams.set("client_reference_id", leadId);
  if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    url.searchParams.set("prefilled_email", email);
  }
  return url.href;
}

function updateMariaHandoffLinks(summary) {
  const recipient = requestEmail;
  const subject = `Alpha Platinum Maria Lead ${currentMariaLeadId}`;
  const body = summary.replace(/\r?\n/g, "\r\n");
  const gmailUrl = new URL("https://mail.google.com/mail/");
  gmailUrl.search = new URLSearchParams({ view: "cm", fs: "1", to: recipient, su: subject, body }).toString();
  mariaPreparedSummary = summary;
  mariaMailAppHandoff.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  mariaGmailHandoff.href = gmailUrl.href;
  mariaWhatsAppHandoff.href = `https://wa.me/16783870355?text=${encodeURIComponent(summary)}`;
  mariaEmailDraft.value = `To: ${recipient}\nSubject: ${subject}\n\n${summary}`;
}

function setMariaEmailStatus(key) {
  mariaEmailStatusKey = key;
  mariaEmailStatus.textContent = key ? mariaCopy()[key] : "";
}

async function copyMariaEmailRequest() {
  if (!mariaPreparedSummary) return;
  const draft = mariaEmailDraft.value;
  try {
    if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(draft);
    if (mariaEmailDraft.value === draft) setMariaEmailStatus("emailCopied");
  } catch {
    if (mariaEmailDraft.value !== draft) return;
    mariaEmailDraftDetails.open = true;
    mariaEmailDraft.focus();
    mariaEmailDraft.select();
    mariaEmailDraft.setSelectionRange(0, draft.length);
    setMariaEmailStatus("emailCopyFallback");
  }
}

function setMariaHandoffVisible(visible) {
  mariaHandoffActions.classList.toggle("is-visible", visible);
  mariaHandoffActions.setAttribute("aria-hidden", String(!visible));
  if (!visible) {
    mariaPreparedSummary = "";
    mariaEmailOptions.hidden = true;
    mariaEmailHandoff.setAttribute("aria-expanded", "false");
    mariaEmailDraft.value = "";
    mariaEmailDraftDetails.open = false;
    [mariaGmailHandoff, mariaMailAppHandoff, mariaWhatsAppHandoff].forEach((link) => link.removeAttribute("href"));
    setMariaEmailStatus("");
  }
}

function mariaLikelyTier(data) {
  return getBudgetMinimum(data.get("budget")) >= 35000 ? "premium" : "standard";
}

function mariaHasSensitiveQuestion(question) {
  return /finance|loan|title|customs|export document|sanction|dealer fee|tax|availability|final price|wire|card number|routing|account number/i.test(question || "");
}

function refreshMariaVoices() {
  if (!("speechSynthesis" in window)) return [];
  cachedMariaVoices = window.speechSynthesis.getVoices();
  return cachedMariaVoices;
}

function mariaVoicePreference(language = currentLanguage) {
  return language === "es"
    ? { lang: "es-US", languageRoot: "es", preferredName: "Google español de Estados Unidos" }
    : { lang: "en-US", languageRoot: "en", preferredName: "Google US English" };
}

function chooseMariaVoice(voices, language = currentLanguage) {
  const preference = mariaVoicePreference(language);
  const preferred = preference.languageRoot === "es"
    ? [
        new RegExp(`^${preference.preferredName}$`, "i"),
        /Google.*espa/i,
        /Google.*Spanish/i,
        /Paulina|Monica|Luciana|Marisol|Maria/i
      ]
    : [
        new RegExp(`^${preference.preferredName}$`, "i"),
        /Google US English/i,
        /Google.*English.*United States/i,
        /Samantha|Ava|Nicky|Susan|Victoria/i,
        /Microsoft Zira/i,
        /Microsoft Aria/i,
        /Jenny|Sara|Sonia|Female|Natural|Maria/i
      ];

  const exactLocaleVoices = voices.filter((voice) => voice.lang?.toLowerCase() === preference.lang.toLowerCase());
  const languageVoices = voices.filter((voice) => voice.lang?.toLowerCase().startsWith(preference.languageRoot));
  const voice = preferred
    .map((pattern) => exactLocaleVoices.find((item) => pattern.test(`${item.name} ${item.lang}`)))
    .find(Boolean)
    || exactLocaleVoices[0]
    || preferred
      .map((pattern) => languageVoices.find((item) => pattern.test(`${item.name} ${item.lang}`)))
      .find(Boolean)
    || languageVoices[0]
    || voices.find((item) => item.default)
    || null;

  return {
    voice,
    preference,
    fallbackUsed: !voice || voice.name !== preference.preferredName || voice.lang !== preference.lang
  };
}

function mariaSpeechState() {
  if (!isMariaVoicePreviewAvailable()) {
    return {
      available: false,
      speaking: false,
      pending: false,
      paused: false
    };
  }

  return {
    available: true,
    speaking: window.speechSynthesis.speaking,
    pending: window.speechSynthesis.pending,
    paused: window.speechSynthesis.paused
  };
}

function logMariaVoiceDiagnostics(voices, selectedVoice, preference, fallbackUsed, stage = "voice-selected", extra = {}) {
  console.info("Maria voice diagnostics", {
    stage,
    userAgent: navigator.userAgent,
    appLanguage: currentLanguage,
    preferredLanguage: preference.lang,
    preferredVoiceHint: preference.preferredName,
    selectedVoice: selectedVoice ? `${selectedVoice.name} (${selectedVoice.lang})` : "browser default by utterance.lang",
    fallbackUsed,
    speechState: mariaSpeechState(),
    ...extra,
    availableVoices: voices.map((voice) => ({
      name: voice.name,
      lang: voice.lang,
      localService: voice.localService,
      default: voice.default
    }))
  });
}

function setMariaCheckout(tier, muted = false) {
  const copy = t();
  const mariaText = mariaCopy();
  const premium = tier === "premium";
  const checkoutReady = Boolean(buildStripeCheckoutUrl(tier, {
    leadId: currentMariaLeadId,
    email: mariaField("contact")?.value || ""
  }));
  mariaFeeLane.textContent = copy.selects.tierOptions[premium ? 1 : 0];
  mariaFeeAmount.textContent = premium ? "$1,499" : "$699";
  mariaCheckoutButton.dataset.tier = tier;
  mariaCheckoutButton.disabled = muted || !checkoutReady;
  mariaCheckoutButton.textContent = checkoutReady ? mariaText.checkoutButton : mariaText.checkoutButtonPending;
  mariaCheckoutPreview.classList.add("is-visible");
  mariaCheckoutPreview.classList.toggle("is-muted", muted || !checkoutReady);
}

function updateMariaConductorReply() {
  if (!mariaPopover.open) return;
  setMariaEngineState("qualifying");
  setMariaReply(mariaPromptForData());
}

function speakMariaGreeting(vehicle = selectedConciergeVehicle) {
  const copy = mariaCopy();
  if (!isMariaVoicePreviewAvailable()) {
    mariaWidgetState.textContent = copy.voiceUnavailable;
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(copy.voiceGreeting(vehicle));
  const voices = cachedMariaVoices.length ? cachedMariaVoices : refreshMariaVoices();
  const { voice: warmVoice, preference, fallbackUsed } = chooseMariaVoice(voices);
  const buttonPressedAt = performance.now();
  logMariaVoiceDiagnostics(voices, warmVoice, preference, fallbackUsed, "button-pressed", {
    textLength: utterance.text.length,
    beforeSpeak: mariaSpeechState()
  });
  if (warmVoice) utterance.voice = warmVoice;
  utterance.lang = warmVoice?.lang || preference.lang;
  utterance.rate = 0.92;
  utterance.pitch = 1.04;
  utterance.volume = 0.86;
  utterance.onstart = () => {
    mariaWidgetState.textContent = mariaCopy().stateReady;
    console.info("Maria speech started", {
      elapsedMs: Math.round(performance.now() - buttonPressedAt),
      speechState: mariaSpeechState()
    });
  };
  utterance.onend = () => {
    console.info("Maria speech ended", {
      durationMs: Math.round(performance.now() - buttonPressedAt),
      speechState: mariaSpeechState()
    });
  };
  utterance.onerror = (event) => {
    console.info("Maria speech error", {
      error: event.error,
      elapsedMs: Math.round(performance.now() - buttonPressedAt),
      speechState: mariaSpeechState()
    });
  };
  window.speechSynthesis.resume();
  logMariaVoiceDiagnostics(voices, warmVoice, preference, fallbackUsed, "before-speak", {
    afterResume: mariaSpeechState()
  });
  console.info(`Maria selected voice: ${warmVoice ? `${warmVoice.name} (${warmVoice.lang})` : `browser default (${preference.lang})`}`);
  window.speechSynthesis.speak(utterance);
  console.info("Maria speak issued", {
    elapsedMs: Math.round(performance.now() - buttonPressedAt),
    speechState: mariaSpeechState()
  });
}

function resetMariaWidget() {
  const copy = mariaCopy();
  stopMariaAudio();
  selectedConciergeVehicle = null;
  currentMariaLeadId = createMariaLeadId();
  mariaLeadId.textContent = currentMariaLeadId;
  setMariaAudioClip("welcome");
  mariaWidgetForm.reset();
  mariaConversationLog = [];
  mariaConversation.replaceChildren();
  addMariaConversation("maria", copy.conversationGreeting);
  mariaWidgetTitle.textContent = copy.title;
  mariaWidgetMessage.textContent = copy.message;
  setMariaReply(copy.resetReply);
  setMariaStep(0);
  mariaCheckoutPreview.classList.remove("is-visible", "is-muted");
  mariaCheckoutButton.disabled = false;
  mariaCheckoutButton.dataset.tier = "";
  setMariaHandoffVisible(false);
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function startFreshMariaPacket() {
  currentMariaLeadId = createMariaLeadId();
  mariaLeadId.textContent = currentMariaLeadId;
  mariaWidgetForm.reset();
  mariaCheckoutPreview.classList.remove("is-visible", "is-muted");
  mariaCheckoutButton.disabled = false;
  mariaCheckoutButton.dataset.tier = "";
  setMariaHandoffVisible(false);
}

function hideMariaNudge() {
  mariaNudge.inert = true;
  mariaNudge.classList.remove("is-visible");
  mariaLauncher.classList.remove("is-pulsing");
  if (mariaNudgeTimer) {
    window.clearTimeout(mariaNudgeTimer);
    mariaNudgeTimer = null;
  }
}

function showMariaNudge() {
  if (mariaHasEngaged || mariaPopover.open) return;
  mariaNudge.inert = false;
  mariaNudge.classList.add("is-visible");
  mariaLauncher.classList.add("is-pulsing");
}

function scheduleMariaNudge() {
  hideMariaNudge();
  mariaNudgeTimer = window.setTimeout(showMariaNudge, 24000);
}

function openMariaWidget(vehicle = null) {
  if (mariaPopover.open) return;
  mariaReturnFocus = document.activeElement;
  mariaHasEngaged = true;
  hideMariaNudge();
  const fresh = vehicle || mariaConversationLog.length === 0;
  if (vehicle) {
    startFreshMariaPacket();
    selectedConciergeVehicle = vehicle;
  }
  mariaLeadId.textContent = currentMariaLeadId;
  if (vehicle) {
    setMariaValue("vehicle", `${vehicle.year} ${vehicle.make} ${vehicle.model}`, true);
    setMariaValue("mileage", vehicle.mileage, true);
    setMariaValue("question", vehicle.requestNote || `I am interested in the ${vehicle.year} ${vehicle.make} ${vehicle.model}.`, true);
    mariaField("confirm").checked = false;
    mariaField("consent").checked = false;
  }

  const copy = mariaCopy();
  if (fresh) {
    mariaConversationLog = [];
    mariaConversation.replaceChildren();
    addMariaConversation("maria", vehicle ? copy.conversationVehicle(vehicle) : copy.conversationGreeting);
    setMariaStep(0);
  }
  mariaWidgetTitle.textContent = copy.title;
  mariaWidgetMessage.textContent = selectedConciergeVehicle ? copy.vehicleReply(selectedConciergeVehicle) : copy.message;
  document.body.classList.add("maria-open");
  mariaPopover.showModal();
  if (fresh) mariaCard.scrollTop = 0;
  if (vehicle) playMariaAudio(vehicle.audioClip || "vehicle");
}

function closeMariaWidget({ restoreFocus = true } = {}) {
  if (!mariaPopover.open) return;
  mariaPopover.close();
  document.body.classList.remove("maria-open");
  stopMariaAudio();
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  if (!restoreFocus) return;
  if (mariaReturnFocus?.isConnected && !mariaReturnFocus.inert && mariaReturnFocus.getClientRects().length) {
    mariaReturnFocus.focus();
  } else {
    mariaLauncher.focus();
  }
}

function applyMariaVoiceAvailability() {
  setMariaAudioAvailable(mariaAudioAvailable);
}

function prepareMariaRequest() {
  const copy = mariaCopy();
  const data = new FormData(mariaWidgetForm);
  const packet = getMariaWidgetData();
  const firstMissingDetail = mariaStepOrder.find((step) =>
    step !== "confirm" && step !== "consent" && !isMariaStepComplete(step, packet)
  );
  if (firstMissingDetail) {
    setMariaStep(stepIndexForMariaStep(firstMissingDetail));
    return;
  }
  const tier = mariaLikelyTier(data);
  const tierLabel = mariaTierLabel(tier);
  const fee = mariaTierFee(tier);
  const hasConsent = data.get("consent") === "on";
  const hasConfirmation = data.get("confirm") === "on";
  const sensitive = mariaHasSensitiveQuestion(`${packet.vehicle} ${packet.question}`);
  const summary = buildMariaLeadSummary(packet, tier);

  if (!hasConfirmation) {
    setMariaEngineState("verifying");
    setMariaReply(`${copy.confirmLine(packet.name, packet.address)} ${copy.nextPrompts.confirm}`);
    setMariaStep(stepIndexForMariaStep("confirm"));
    mariaCheckoutPreview.classList.remove("is-visible", "is-muted");
    setMariaHandoffVisible(false);
    return;
  }

  if (!hasConsent) {
    setMariaEngineState("consent");
    setMariaReply(copy.consentReply);
    setMariaStep(stepIndexForMariaStep("consent"));
    mariaCheckoutPreview.classList.remove("is-visible", "is-muted");
    setMariaHandoffVisible(false);
    return;
  }

  if (sensitive) {
    setMariaEngineState("team");
    setMariaReply(`${copy.guardrailReply} ${copy.confirmLine(packet.name, packet.address)}`);
    addMariaConversation("maria", mariaReply.textContent);
    mariaCheckoutPreview.classList.remove("is-visible", "is-muted");
    updateMariaHandoffLinks(summary);
    setMariaHandoffVisible(true);
    return;
  }

  setMariaEngineState("checkout");
  setMariaCheckout(tier, false);
  updateMariaHandoffLinks(summary);
  setMariaReply(`${copy.packetReady(currentMariaLeadId, tierLabel, fee)} ${buildStripeCheckoutUrl(tier, {
    leadId: currentMariaLeadId,
    email: data.get("contact") || ""
  }) ? copy.checkoutReply : copy.checkoutPendingReply}`);
  addMariaConversation("maria", mariaReply.textContent);
  setMariaAudioClip("handoff");
  setMariaEngineState("handoff");
  setMariaHandoffVisible(true);
}

function updateTierFromVehicle() {
  const result = evaluateTier();
  setTier(result.tier, result.reason);
}

function resetIntakeForm() {
  intakeForm.reset();
  intakeLeadId = "";
  clearIntakeHandoff();
  renderModels("");
  customColorWrap.classList.add("hidden-field");
  customColorInput.required = false;
  setTier("standard", t().tierDefault);
}

function requestVehicle(vehicle, requestNote = "") {
  clearIntakeHandoff();
  vehicleYearSelect.value = String(vehicle.year);
  vehicleMakeSelect.value = vehicle.make;
  renderModels(vehicle.make);
  vehicleModelInput.value = vehicle.model;
  setTier(vehicle.tier, t().tierShowroom);
  openMariaWidget(requestNote ? { ...vehicle, requestNote } : vehicle);
}

function clearIntakeHandoff() {
  preparedIntakeTier = "";
  intakeHandoff.hidden = true;
  intakeDraft.value = "";
  formNote.textContent = "";
  intakeEmail.removeAttribute("href");
  intakeCheckout.removeAttribute("href");
  intakeCheckout.hidden = true;
}

function applyIntakeHandoffLanguage() {
  const copy = t().intakeHandoff;
  setText("#intakeHandoffTitle", copy.title);
  setText("#intakeDraftLabel", copy.draft);
  intakeEmail.textContent = copy.email;
  intakeCheckout.textContent = copy.checkout;
  if (preparedIntakeTier) {
    formNote.textContent = copy.prepared(intakeLeadId);
    setText("#intakePaymentNote", intakeCheckout.hidden ? copy.paymentPending : copy.paymentReady);
  }
}

function buildLeadSummary(data, leadId = "") {
  return [
    `Alpha Platinum intake request`,
    leadId ? `Lead ID: ${leadId}` : "",
    `Name: ${data.get("fullName")}`,
    `Email: ${data.get("email")}`,
    `Phone: ${data.get("phone")}`,
    `Country: ${data.get("country")}`,
    `Vehicle: ${data.get("vehicleYear")} ${data.get("vehicleMake")} ${data.get("vehicleModel")}`,
    `Preferred exterior color: ${getSelectedColor(data)}`,
    `Budget: ${data.get("budget")}`,
    `Maximum mileage: ${data.get("maxMileage") === "any" ? "Flexible" : `Under ${Number(data.get("maxMileage")).toLocaleString()} mi`}`,
    `Destination: ${data.get("destination")}`,
    `Timeline: ${data.get("timeline")}`,
    `Tier: ${data.get("tier")}`,
    `Tier reason: ${tierReason.textContent}`,
    `Buyer 18+: ${data.get("ageConfirm") === "on" ? "Yes" : "No"}`,
    `Valid bank/payment method: ${data.get("bankConfirm") === "on" ? "Yes" : "No"}`,
    `Valid government ID: ${data.get("idConfirm") === "on" ? "Yes" : "No"}`,
    `Terms/privacy/contact consent: ${data.get("privacyConsent") === "on" ? "Yes" : "No"}`,
    `Specs: ${data.get("specs") || "None provided"}`
  ].filter(Boolean).join("\n");
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  requestVehicle(sourcingOpportunities[Number(button.dataset.index)]);
});

weeklyGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  const vehicle = featuredTargets[Number(button.dataset.index)];
  requestVehicle(vehicle, t().weeklyMariaNote(vehicle));
});

mariaLauncher.addEventListener("click", () => openMariaWidget());
mariaNudge.addEventListener("click", () => openMariaWidget());
mariaClose.addEventListener("click", () => closeMariaWidget());
mariaPopover.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeMariaWidget();
});
mariaPopover.addEventListener("keydown", (event) => {
  if (event.key !== "Tab" || event.defaultPrevented) return;
  const controls = Array.from(mariaPopover.querySelectorAll(
    "a[href], button, input, select, textarea, summary, [tabindex]"
  )).filter((control) => control.tabIndex >= 0 && !control.matches(":disabled") && control.getClientRects().length);
  const first = controls[0];
  const last = controls.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
new ResizeObserver(() => {
  mariaCard.style.scrollPaddingTop = `${mariaTopBar.offsetHeight + 8}px`;
}).observe(mariaTopBar);
mariaReset.addEventListener("click", resetMariaWidget);
mariaSpeak.addEventListener("click", toggleMariaAudio);
mariaBack.addEventListener("click", () => setMariaStep(mariaStepIndex - 1, true));
mariaEditVehicle.addEventListener("click", () => setMariaStep(0, true));
mariaNext.addEventListener("click", advanceMariaStep);
mariaField("vehicle").addEventListener("keydown", (event) => {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  advanceMariaStep();
});
mariaMainIntake.addEventListener("click", () => {
  closeMariaWidget({ restoreFocus: false });
  document.querySelector("#source").focus({ preventScroll: true });
});
mariaEmailHandoff.addEventListener("click", () => {
  if (!mariaPreparedSummary) return;
  mariaEmailOptions.hidden = !mariaEmailOptions.hidden;
  mariaEmailHandoff.setAttribute("aria-expanded", String(!mariaEmailOptions.hidden));
});
[mariaMailAppHandoff, mariaGmailHandoff].forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!mariaPreparedSummary) {
      event.preventDefault();
      return;
    }
    setMariaEmailStatus("emailDraftNotice");
  });
});
mariaCopyRequest.addEventListener("click", copyMariaEmailRequest);
mariaWidgetForm.addEventListener("input", () => {
  setMariaHandoffVisible(false);
  mariaCheckoutPreview.classList.remove("is-visible", "is-muted");
  updateMariaConductorReply();
});
mariaWidgetForm.addEventListener("submit", (event) => {
  event.preventDefault();
  prepareMariaRequest();
});
mariaCheckoutButton.addEventListener("click", () => {
  const tier = mariaCheckoutButton.dataset.tier || "premium";
  const checkoutUrl = buildStripeCheckoutUrl(tier, {
    leadId: currentMariaLeadId,
    email: mariaField("contact")?.value || ""
  });
  if (checkoutUrl) window.location.href = checkoutUrl;
});

vehicleMakeSelect.addEventListener("change", () => {
  renderModels(vehicleMakeSelect.value);
  vehicleModelInput.value = "";
  updateTierFromVehicle();
});

[vehicleYearSelect, vehicleModelInput, budgetSelect, maxMileageSelect, countrySelect].forEach((field) => {
  field.addEventListener("input", updateTierFromVehicle);
  field.addEventListener("change", updateTierFromVehicle);
});

vehicleColorSelect.addEventListener("change", () => {
  const custom = vehicleColorSelect.value === "Other / write in";
  customColorWrap.classList.toggle("hidden-field", !custom);
  customColorInput.required = custom;
  if (!custom) customColorInput.value = "";
});

intakeResetTab.addEventListener("click", resetIntakeForm);

function applyMariaLanguage() {
  const copy = mariaCopy();
  stopMariaAudio();
  mariaConversation.setAttribute("aria-label", copy.conversationLabel);
  setText("#mariaLauncher span", copy.launcher);
  setText("#mariaNudgeText", copy.nudge);
  setText("#mariaWidgetKicker", copy.kicker);
  setText("#mariaWidgetTitle", copy.title);
  setText("#mariaWidgetMessage", selectedConciergeVehicle ? copy.vehicleReply(selectedConciergeVehicle) : copy.message);
  setText("#mariaWidgetState", copy.stateReady);
  setText("#mariaNameLabel", copy.nameLabel);
  setText("#mariaVehicleLabel", copy.vehicleLabel);
  setText("#mariaEditVehicle", copy.editVehicle);
  setText("#mariaDestinationLabel", copy.destinationLabel);
  setText("#mariaBudgetLabel", copy.budgetLabel);
  setText("#mariaAddressLabel", copy.addressLabel);
  setText("#mariaMileageLabel", copy.mileageLabel);
  setText("#mariaTimelineLabel", copy.timelineLabel);
  setText("#mariaContactLabel", copy.contactLabel);
  setText("#mariaQuestionLabel", copy.questionLabel);
  setText("#mariaConfirmTitle", copy.confirmTitle);
  setText("#mariaConfirmLabel", copy.confirmLabel);
  setText("#mariaConsentLabel", copy.consentLabel);
  setText("#mariaPrivacyLink", t().privacyNotice);
  setText("#mariaTermsLink", t().termsOfUse);
  setText("#mariaPrepare", copy.prepareButton);
  setText("#mariaMainIntake", copy.mainIntake);
  setText("#mariaSpeak", copy.speak);
  setText("#mariaBack", copy.back);
  setText("#mariaReset", copy.reset);
  const activeCheckoutTier = mariaCheckoutButton.dataset.tier;
  if (activeCheckoutTier) setText("#mariaFeeLane", t().selects.tierOptions[activeCheckoutTier === "premium" ? 1 : 0]);
  setText(
    "#mariaCheckoutButton",
    activeCheckoutTier && !buildStripeCheckoutUrl(activeCheckoutTier, {
      leadId: currentMariaLeadId,
      email: mariaField("contact")?.value || ""
    })
      ? copy.checkoutButtonPending
      : copy.checkoutButton
  );
  setText("#mariaPaymentNote", copy.paymentNote);
  setText("#mariaLeadLabel", copy.leadLabel);
  setText("#mariaEmailHandoff", copy.handoffEmail);
  setText("#mariaWhatsAppHandoff", copy.handoffWhatsApp);
  setText("#mariaEmailInstructions", copy.emailInstructions);
  setText("#mariaGmailHandoff", copy.openGmail);
  setText("#mariaMailAppHandoff", copy.openMailApp);
  setText("#mariaCopyRequest", copy.copyRequest);
  setText("#mariaEmailDraftLabel", copy.reviewEmail);
  setMariaEmailStatus(mariaEmailStatusKey);
  if (mariaPreparedSummary) {
    updateMariaHandoffLinks(buildMariaLeadSummary(getMariaWidgetData(), mariaLikelyTier(new FormData(mariaWidgetForm))));
  }
  if (!mariaReply.textContent || mariaReply.textContent.includes("Hi, I'm Maria") || mariaReply.textContent.includes("Hola, soy Maria")) {
    setMariaReply(copy.initialReply);
  }
  mariaClose.setAttribute("aria-label", copy.close);
  mariaReset.setAttribute("aria-label", copy.reset);
  mariaLauncher.setAttribute("aria-label", copy.launcher);
  mariaNudge.setAttribute("aria-label", copy.launcher);
  setPlaceholder("#mariaName", currentLanguage === "es" ? "Nombre del cliente" : "Client name");
  setPlaceholder("#mariaVehicle", copy.vehiclePlaceholder);
  setPlaceholder("#mariaDestination", currentLanguage === "es" ? "Jamaica" : "Jamaica");
  setPlaceholder("#mariaAddress", currentLanguage === "es" ? "Kingston, Jamaica" : "Kingston, Jamaica");
  setOptionText(mariaField("budget"), 0, t().selects.budget);
  setOptionText(mariaField("budget"), 4, currentLanguage === "es" ? "$120,000+ · revisión del equipo" : "$120,000+ team review");
  setPlaceholder("#mariaMileage", currentLanguage === "es" ? "Menos de 25,000 mi" : "Under 25,000 mi");
  setPlaceholder("#mariaContact", "name@example.com");
  setPlaceholder("#mariaQuestion", currentLanguage === "es" ? "Version, color, envio, tiempo..." : "Trim, color, shipping needs, timing...");
  applyMariaVoiceAvailability();
  if (mariaPopover.open) {
    setMariaStep(mariaStepIndex);
  } else {
    updateMariaStepControls(mariaStepOrder[mariaStepIndex]);
  }
  t().selects.timelineOptions.forEach((text, index) => setOptionText(mariaField("timeline"), index, text));
}

function applyLanguage(lang) {
  currentLanguage = lang;
  const copy = t();
  document.documentElement.lang = lang;
  languageToggle.setAttribute("aria-label", lang === "es" ? "EN ES: Cambiar idioma" : "EN ES: Switch language");
  document.title = copy.pageTitle;
  document.querySelector('meta[name="description"]')?.setAttribute("content", copy.metaDescription);

  setText(".brand small", copy.brandSmall);
  setAllText(".nav a[href^='#']", copy.nav);
  document.querySelectorAll("[data-refund-link]").forEach((link) => {
    link.textContent = link.target === "_blank" ? copy.refundPolicyNewTab : copy.refundPolicy;
    link.href = lang === "es" ? "refunds.html#es" : "refunds.html";
  });
  document.querySelectorAll("[data-refund-summary]").forEach((summary) => {
    summary.textContent = copy.refundSummary;
  });
  setText(".hero .eyebrow", copy.heroEyebrow);
  setText(".hero-copy", copy.heroCopy);
  setText(".hero-actions .primary", copy.browseShowroom);
  setText(".hero-actions .secondary", copy.tellUs);
  setAllText(".region-strip span", copy.regionLabels);
  setAllText(".region-strip strong", copy.regionTitles);
  atlWidgetLabel.textContent = copy.atlWidget.label;
  atlTimeLabel.textContent = copy.atlWidget.time;
  atlWeatherLabel.textContent = copy.atlWidget.weather;
  atlStatusLabel.textContent = copy.atlWidget.status;
  atlStatus.textContent = copy.atlWidget.statusText;
  updateAtlantaClock();
  updateAtlantaWeatherText();
  setText("#showroomEyebrow", copy.showroomEyebrow);
  setText("#opportunityEyebrow", copy.opportunityEyebrow);
  setText("#showroomTitle", copy.showroomTitle);
  setText("#showroomDisclaimer", copy.showroomDisclaimer);
  setText("#about .eyebrow", copy.aboutEyebrow);
  setText("#about h2", copy.aboutTitle);
  setText("#about .section-heading p:not(.eyebrow)", copy.aboutCopy);
  setText(".about-story summary", copy.founderSummary);
  setAllText(".about-story p", [copy.founderCopy1, copy.founderCopy2]);
  setText(".partner-lanes h3", copy.lanesTitle);
  setAllText(".partner-lanes p", [copy.lanesCopy1, copy.lanesCopy2]);
  setText(".source-panel .eyebrow", copy.sourceEyebrow);
  setText(".source-panel h2", copy.sourceTitle);
  setText(".source-panel p:not(.eyebrow)", copy.sourceCopy);
  setText(".fee-box span", copy.currentTier);
  setText("#feeBoundary", copy.feeBoundary);
  setText("#process .eyebrow", copy.processEyebrow);
  setText("#process h2", copy.processTitle);
  document.querySelectorAll(".steps article").forEach((article, index) => {
    article.querySelector("h3").textContent = copy.steps[index][0];
    article.querySelector("p").textContent = copy.steps[index][1];
  });
  setText("#standardsEyebrow", copy.standardsEyebrow);
  setText("#standards-title", copy.standardsTitle);
  setText("#standardsCopy", copy.standardsCopy);
  document.querySelectorAll(".standards-grid article").forEach((article, index) => {
    article.querySelector("h3").textContent = copy.standardsCards[index][0];
    article.querySelector("p").textContent = copy.standardsCards[index][1];
  });
  setText(".contact-card .eyebrow", copy.businessEyebrow);
  setText(".disclosure-copy h2", copy.disclosureTitle);
  setAllText(".disclosure-copy > p", copy.disclosureCopy);
  setText(".footer p:first-child", copy.footer);
  setText("#poweredByLine", copy.poweredBy);

  const labelMap = [
    ["#fullName", copy.labels.fullName],
    ["#email", copy.labels.email],
    ["#phone", copy.labels.phone],
    ["#country", copy.labels.country],
    ["#vehicleYear", copy.labels.year],
    ["#vehicleMake", copy.labels.make],
    ["#vehicleModel", copy.labels.model],
    ["#budget", copy.labels.budget],
    ["#maxMileage", copy.labels.mileage],
    ["#vehicleColor", copy.labels.color],
    ["#customColor", copy.labels.customColor],
    ["#destination", copy.labels.destination],
    ["#timeline", copy.labels.timeline],
    ["#specs", copy.labels.specs]
  ];
  labelMap.forEach(([selector, text]) => {
    const field = document.querySelector(selector);
    const label = field?.closest("label");
    if (label?.firstChild) label.firstChild.textContent = `\n            ${text}\n            `;
  });

  setPlaceholder("#fullName", copy.placeholders.fullName);
  setPlaceholder("#email", copy.placeholders.email);
  setPlaceholder("#phone", copy.placeholders.phone);
  setPlaceholder("#vehicleModel", copy.placeholders.model);
  setPlaceholder("#customColor", copy.placeholders.customColor);
  setPlaceholder("#destination", copy.placeholders.destination);
  setPlaceholder("#specs", copy.placeholders.specs);
  setOptionText(countrySelect, 0, copy.selects.country);
  setOptionText(vehicleYearSelect, 0, copy.selects.year);
  setOptionText(vehicleMakeSelect, 0, copy.selects.make);
  setOptionText(budgetSelect, 0, copy.selects.budget);
  setOptionText(budgetSelect, 4, lang === "es" ? "$120,000+ · revisión del equipo" : "$120,000+ team review");
  setOptionText(maxMileageSelect, 0, copy.selects.mileage);
  setOptionText(vehicleColorSelect, 0, copy.selects.color);
  setOptionText(timelineSelect, 0, copy.selects.timeline);
  copy.selects.mileageOptions.forEach((text, index) => setOptionText(maxMileageSelect, index + 1, text));
  copy.selects.timelineOptions.forEach((text, index) => setOptionText(timelineSelect, index + 1, text));

  setText(".eligibility-panel legend", copy.eligibilityLegend);
  setText("#tierLabel", copy.labels.tier);
  setAllText(".eligibility-panel .check-row span", [copy.eligibilityAge, copy.eligibilityBank, copy.eligibilityId, copy.eligibilityPrivacy]);
  setText("#eligibilityNote", copy.eligibilityNote);
  setText("#legalReviewLabel", copy.legalReview);
  setText("#privacyNoticeLink", copy.privacyNotice);
  setText("#termsLink", copy.termsOfUse);
  setText("#intakePrepare", copy.startIntake);
  setText("#intakeResetTab", copy.resetIntake);
  intakeResetTab.setAttribute("aria-label", copy.resetIntake);
  applyIntakeHandoffLanguage();
  applyMariaLanguage();

  const contactParagraphs = document.querySelectorAll(".contact-card p:not(.eyebrow)");
  if (contactParagraphs[0]) contactParagraphs[0].innerHTML = `<strong>${copy.dba}</strong> Alpha Platinum Auto Broker`;
  if (contactParagraphs[1]) contactParagraphs[1].innerHTML = `<strong>${copy.email}</strong> <a href="mailto:rowtronicconsulting@gmail.com">rowtronicconsulting@gmail.com</a>`;
  if (contactParagraphs[2]) contactParagraphs[2].innerHTML = `<strong>${copy.phone}</strong> <a href="tel:+16783870355">+1 (678) 387-0355</a>`;
  if (contactParagraphs[3]) contactParagraphs[3].innerHTML = `<strong>${copy.address}</strong> 909 Eagles Landing Pkwy Ste 440 #2159, Stockbridge, GA 30281`;
  if (contactParagraphs[4]) contactParagraphs[4].innerHTML = `<strong>${copy.operationsManager}</strong> Lance Johnson`;
  if (contactParagraphs[5]) contactParagraphs[5].innerHTML = `<strong>${copy.operationsCell}</strong> <a href="tel:+15186987516">+1 (518) 698-7516</a>`;

  const translatedTier = evaluateTier();
  setTier(translatedTier.tier, translatedTier.reason);
  renderInventory();
  languageToggle.querySelectorAll("span").forEach((item) => {
    item.classList.toggle("active", item.textContent.toLowerCase() === lang);
  });
}

languageToggle.addEventListener("click", (event) => {
  const requestedLanguage = event.target.closest("[data-lang]")?.dataset.lang;
  applyLanguage(requestedLanguage || (currentLanguage === "en" ? "es" : "en"));
});

intakeForm.addEventListener("input", (event) => {
  if (!intakeHandoff.contains(event.target)) clearIntakeHandoff();
});

intakeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(intakeForm);
  const result = evaluateTier();
  setTier(result.tier, result.reason);
  data.set("tier", result.tier);
  intakeLeadId ||= createMariaLeadId();
  const checkoutUrl = buildStripeCheckoutUrl(result.tier, {
    leadId: intakeLeadId,
    email: data.get("email") || ""
  });
  const summary = buildLeadSummary(data, intakeLeadId);
  const subject = encodeURIComponent(`Alpha Platinum intake ${intakeLeadId}`);
  const body = encodeURIComponent(summary.replace(/\r?\n/g, "\r\n"));
  intakeDraft.value = summary;
  intakeEmail.href = `mailto:${requestEmail}?subject=${subject}&body=${body}`;

  intakeCheckout.hidden = !checkoutUrl;
  if (checkoutUrl) {
    intakeCheckout.href = checkoutUrl;
  } else {
    intakeCheckout.removeAttribute("href");
  }

  preparedIntakeTier = result.tier;
  applyIntakeHandoffLanguage();
  intakeHandoff.hidden = false;
  document.querySelector("#intakeHandoffTitle").focus();
});

renderCountries();
renderMakes();
renderColors();
for (const option of Array.from(budgetSelect.options).slice(1)) {
  const budgetOption = option.cloneNode(true);
  budgetOption.value = option.value;
  mariaField("budget").append(budgetOption);
}
renderInventory();
mariaLeadId.textContent = currentMariaLeadId;
applyLanguage("en");
document.querySelector("#intakePrepare").disabled = false;
updateAtlantaClock();
fetchAtlantaWeather();
if ("speechSynthesis" in window) {
  refreshMariaVoices();
  if (typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", refreshMariaVoices);
  } else {
    window.speechSynthesis.onvoiceschanged = refreshMariaVoices;
  }
}
setMariaAudioAvailable(false);
detectMariaAudio();
scheduleMariaNudge();
setInterval(updateAtlantaClock, 1000);
setInterval(fetchAtlantaWeather, 900000);
