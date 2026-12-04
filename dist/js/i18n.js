/* ==========================================================================
   i18n · Versión en inglés del portafolio.

   index.html está escrito en español. scripts/build.py usa este
   diccionario para generar en/index.html ya traducido (así Google indexa
   las dos versiones). Los textos que no están en el diccionario (nombres
   propios, tecnologías…) se quedan igual.
   ========================================================================== */
(function () {
  'use strict';

  var EN = {
    // ---- menú y portada
    'Sobre mí': 'About', 'Proyectos': 'Projects', 'Experiencia': 'Experience',
    'Educación': 'Education', 'Contacto': 'Contact',
    'Disponible': 'Available',
    'Construyo aplicaciones web y multiplataforma combinando criterio técnico, atención al detalle y espíritu creativo.':
      'I build web and cross-platform apps combining technical judgement, attention to detail and a creative spirit.',
    'Ver proyectos': 'See projects', 'proyectos': 'projects', 'tecnologías': 'technologies',
    'IA · Ollama · Scraping': 'AI · Ollama · Scraping',

    // ---- sobre mí
    'Hola,': 'Hi,', 'soy': "I'm",
    'Desarrolladora Full Stack en formación, cursando el Grado Superior en DAM. Mi trayectoria combina experiencia administrativa real con una creciente especialización en tecnología.':
      "Full Stack Developer in training, currently studying a Higher Vocational Degree in Cross-Platform App Development (DAM). My background combines real administrative experience with a growing specialisation in technology.",
    'Me apasiona construir soluciones digitales que unan funcionalidad con diseño. Resolutiva, organizada y con espíritu emprendedor.':
      "I love building digital solutions that bring together functionality and design. Problem-solver, organised and entrepreneurial.",
    'Emprendedora': 'Entrepreneurial', 'Comunicación': 'Communication', 'Trabajo en equipo': 'Teamwork',
    'Resolutiva': 'Problem-solver', 'Marketing digital': 'Digital marketing', 'IA aplicada': 'Applied AI',

    // ---- stack
    'Stack técnico': 'Tech stack', 'Tecnologías &': 'Technologies &', 'herramientas': 'tools',
    'IA / Ollama': 'AI / Ollama',

    // ---- proyectos
    'Lo que he': "What I've", 'construido': 'built', 'proyectos en total': 'projects in total',
    'Thais Esteve · Fotografía': 'Thais Esteve · Photography',
    'Web para fotógrafa profesional de familia y naturaleza. Galerías, redes sociales y formulario de contacto.':
      'Website for a professional family and nature photographer. Galleries, social media and contact form.',
    'Galería de fotos estilo Netflix para la fotógrafa Thais Esteve. Navegación por secciones con thumbnails y visor.':
      'Netflix-style photo gallery for photographer Thais Esteve. Section navigation with thumbnails and viewer.',
    'Web Portafolios': 'Portfolio Website',
    'Aplicación web con Flask y SQLite para gestionar y mostrar portafolios profesionales. Backend completo en Python.':
      'Flask and SQLite web app to manage and showcase professional portfolios. Full Python backend.',
    'Correo IMAP': 'IMAP Mail',
    'Correo Thais': 'Thais Mail',
    'Descargar Imágenes de Internet': 'Web Image Downloader',
    'Descargar Imágenes con IA': 'AI Image Downloader',
    'IA': 'AI',
    'Ollama Currículum': 'Ollama Résumé',
    'Web Adopciones': 'Pet Adoption Website',
    'IA para Dietética': 'AI for Nutrition',
    'IA Inicial': 'AI Basics',
    'Web con Panel de Control': 'Website with Control Panel',
    'Panel de Control Pet Shop': 'Pet Shop Control Panel',
    'Tienda de Juguetes': 'Toy Store',
    'Tienda Juguetes Mejorada': 'Improved Toy Store',
    'Blog Conia · Artículos': 'Blog Conia · Articles',
    'Landing Curso IA': 'AI Course Landing Page',
    'Posicionamiento SEO': 'SEO Ranking',
    'Sistema de Automatización de Correos': 'Email Automation System',
    'Sistema automatizado de gestión de correos electrónicos. Lectura, clasificación y respuesta automática de emails.':
      'Automated email management system. Reads, classifies and automatically replies to emails.',
    'Automatización': 'Automation',
    'Generador de Presupuestos y Facturas': 'Quote & Invoice Generator',
    'Aplicación web para generar automáticamente presupuestos y facturas de forma rápida y profesional.':
      'Web app to automatically generate quotes and invoices quickly and professionally.',
    'Plataforma de Clasificación Documental': 'Document Classification Platform',
    'Herramienta de Extracción Automática de Datos': 'Automatic Data Extraction Tool',
    'Asistente Virtual Interno para Empleados': 'Internal Virtual Assistant for Employees',
    'Asistente virtual con IA para que los empleados puedan consultar procedimientos internos de forma rápida y sencilla.':
      'AI virtual assistant so employees can look up internal procedures quickly and easily.',
    'Chatbot de Atención al Cliente': 'Customer Service Chatbot',
    'Sistema de Respuesta Automática a Consultas': 'Automatic Query Response System',
    'Plataforma de Análisis de Ventas': 'Sales Analytics Platform',
    'Plataforma que genera informes automáticos y detecta tendencias comerciales a partir de datos de ventas.':
      'Platform that generates automatic reports and detects business trends from sales data.',
    'Panel de Control Empresarial con KPIs': 'Business Dashboard with KPIs',
    'Sistema Predictivo de Demanda y Ventas': 'Demand & Sales Forecasting System',
    'Datos': 'Data',
    'Segmentación Automática de Clientes': 'Automatic Customer Segmentation',
    'Seguimiento Inteligente de Oportunidades Comerciales': 'Smart Sales Opportunity Tracking',
    'Asistente WhatsApp': 'WhatsApp Assistant',
    'Automatización de Procesos Administrativos': 'Administrative Process Automation',
    'Flujos': 'Workflows',
    'Plataforma de Digitalización de Documentos': 'Document Digitisation Platform',
    'Asistente para Generación de Informes Empresariales': 'Business Report Generation Assistant',
    'Herramienta de Apoyo a la Toma de Decisiones': 'Decision Support Tool',
    'Sistema de Análisis de Satisfacción del Cliente': 'Customer Satisfaction Analysis System',
    'Copiloto Empresarial con Documentación Interna': 'Business Copilot with Internal Docs',
    'Sistema de Automatización de Recursos Humanos': 'HR Automation System',
    'Plataforma de Control y Análisis de Productividad': 'Productivity Monitoring & Analysis Platform',
    'Generación Automática de Contenidos Corporativos': 'Automatic Corporate Content Generation',
    'Herramienta de generación automática de contenidos comerciales y comunicaciones corporativas con IA.':
      'Tool to automatically generate marketing content and corporate communications with AI.',
    'Sistema de Apoyo a la Gestión Comercial': 'Sales Management Support System',
    'Juego': 'Game',
    'Plataforma de Digitalización para Pequeñas Empresas': 'Digitisation Platform for Small Businesses',
    'Servicio de Auditoría Tecnológica Empresarial': 'Business Technology Audit Service',
    'Plataforma de Integración de Datos Empresariales': 'Business Data Integration Platform',
    'Sistema de Implantación Progresiva de IA': 'Progressive AI Adoption System',
    'Organización Automática de Agendas y Tareas': 'Automatic Schedule & Task Organiser',
    'Sistema de Automatización de Atención Postventa': 'After-Sales Service Automation System',
    'Servicio de Mantenimiento de Soluciones IA': 'AI Solutions Maintenance Service',
    'Carta Digital con IA para Restaurantes': 'AI Digital Menu for Restaurants',
    'Plataforma de Gestión de Candidatos con IA': 'AI Candidate Management Platform',
    'Plataforma para crear portfolios profesionales con IA de forma rápida y sencilla.':
      'Platform to create professional portfolios with AI quickly and easily.',
    'Fichaje Labora TAME': 'Labora TAME Time Tracking',
    'SaaS Competencia': 'Competitor SaaS',
    'Seguimiento de partidas de juegos de mesa con ranking Elo multijugador, recomendador y asistente IA.':
      'Board game match tracker with multiplayer Elo ranking, recommender and AI assistant.',
    'Ficheros': 'Files',
    'Registro de productos, entradas, salidas y existencias con usuarios por rol. Los datos van en SBD, mi propio motor de bases de datos, e incluye un recorrido 3D por el almacén con Three.js.':
      'Tracks products, stock in, stock out and inventory levels with role-based users. Data is stored in SBD, my own database engine, and it includes a 3D warehouse tour built with Three.js.',
    'Gestor de Contactos':
      'Contact Manager',
    'Agenda de contactos en fichas: añadir, buscar y editar, y exportar o importar la agenda entera en CSV, JSON o XML. Tiene versión de escritorio con Tkinter y versión web con cuentas.':
      'Contact book on index cards: add, search and edit, and export or import the whole book as CSV, JSON or XML. It has a Tkinter desktop version and a web version with accounts.',
    'APEX 峠 · Configurador de coches 3D':
      'APEX 峠 · 3D Car Configurator',
    'Configurador de coches deportivos con modelos 3D reales de 10 marcas: eliges modelo, color y carrocería con un presupuesto y lo guardas en tu garaje. Con cuentas de usuario, hecho con Flask y Three.js.':
      'Sports car configurator with real 3D models from 10 brands: pick the model, colour and bodywork within a budget and save it to your garage. With user accounts, built with Flask and Three.js.',
    'Asistente de IA para WhatsApp: contesta cuando lo llamas por su nombre y usa documentos propios como base de conocimiento (RAG con ChromaDB), con Llama 3.2 en local mediante Ollama.':
      'AI assistant for WhatsApp: it answers when you call it by name and uses your own documents as its knowledge base (RAG with ChromaDB), running Llama 3.2 locally through Ollama.',
    'Editor de presentaciones en el navegador: diapositivas con diseños de portada, viñetas, cita o imagen, colores y fondos propios, modo presentación y exportación a PDF y JSON.':
      'In-browser presentation editor: slides with cover, bullet, quote or image layouts, custom colours and backgrounds, presentation mode and PDF and JSON export.',
    'Chat que responde con una base propia de preguntas y respuestas y con un modelo Qwen 2.5 pequeño ajustado con esos datos. Servidor en Flask, modo estricto que dice «no lo sé» y opción de añadir respuestas nuevas.':
      'Chat that answers from its own question-and-answer base and from a small Qwen 2.5 model fine-tuned on that data. Flask server, a strict mode that says “I don’t know” and the option to add new answers.',
    'Panel de administración en PHP con inicio de sesión y secciones de clientes, pedidos, productos y almacén, maquetado con clases de utilidad al estilo de Tailwind.':
      'PHP admin panel with login and sections for customers, orders, products and stock, laid out with Tailwind-style utility classes.',
    'Genera las imágenes de la web de un producto a partir de un XML: Llama 3 escribe la descripción de cada imagen y Stable Diffusion la crea en local. Después monta la página con ellas.':
      'Generates the images for a product website from an XML file: Llama 3 writes a description for each image and Stable Diffusion creates it locally. Then it builds the page with them.',
    '# SBD: mi propio motor de bases de datos':
      '# SBD: my own database engine',
    'Buscar proyecto, tecnología…':
      'Search projects, technologies…',
    'Buscar proyectos':
      'Search projects',
    'En vivo':
      'Live',
    'Código':
      'Code',
    'Pregúntale por mi trabajo. Es una IA que funciona en mi propio servidor.':
      'Ask it about my work. It\'s an AI running on my own server.',
    'Cerrar SerenaGPT':
      'Close SerenaGPT',
    '¡Hola! Soy el asistente de Serena. Te cuento qué proyectos ha hecho, qué experiencia tiene y cómo contactar con ella.':
      'Hi! I\'m Serena\'s assistant. I can tell you about the projects she has built, her experience and how to get in touch with her.',
    '¿Qué proyectos se pueden probar?':
      'Which projects can I try?',
    '¿Qué ha hecho con IA?':
      'What has she built with AI?',
    '¿Qué experiencia tiene?':
      'What experience does she have?',
    '¿Cómo contacto con ella?':
      'How can I contact her?',
    'Escribe tu pregunta…':
      'Type your question…',
    'Tu pregunta':
      'Your question',
    'Enviar':
      'Send',
    'Responde con lo que hay en este portafolio y no guarda tus preguntas.':
      'It answers from what\'s in this portfolio and doesn\'t store your questions.',
    'Pensando…':
      'Thinking…',
    'La primera respuesta tarda un poco: es una IA en un servidor pequeño.':
      'The first answer takes a moment: this AI runs on a small server.',
    'Hay alguien preguntando; voy enseguida…':
      'Someone else is asking; I\'ll be right with you…',
    'No he podido conectar. Prueba otra vez o escribe a Serena a serenaestevee@gmail.com.':
      'I couldn\'t connect. Try again or write to Serena at serenaestevee@gmail.com.',
    'Preguntar a SerenaGPT por este proyecto':
      'Ask SerenaGPT about this project',
    'Preguntar':
      'Ask',
    'Escribirle un correo':
      'Send her an email',
    'Formulario de contacto':
      'Contact form',
    'Ver sus datos de contacto':
      'See her contact details',
    'Copiar el correo':
      'Copy email address',
    'Copiar el teléfono':
      'Copy phone number',
    'soffice · Ofimática': 'soffice · Office Suite',
    'Paquete de ofimática para la web hecho desde cero: shoja, una hoja de cálculo con unas 140 fórmulas en español, y stexto, un procesador de textos. Abren y guardan archivos .xlsx y .docx sin librerías externas.':
      'Web office suite built from scratch: shoja, a spreadsheet with around 140 formulas in Spanish, and stexto, a word processor. Both open and save .xlsx and .docx files without external libraries.',
    'sforms · Formularios': 'sforms · Forms',
    'Crea formularios y encuestas al estilo de Google Forms, comparte el enlace y mira las respuestas con sus gráficas o descárgalas en CSV. Quien responde no necesita cuenta. Los datos se guardan en SBD.':
      'Build Google Forms-style forms and surveys, share the link and view the responses as charts or download them as CSV. Respondents don\'t need an account. Data is stored in SBD.',
    'scloud · Nube de archivos': 'scloud · File Cloud',
    'Nube privada para guardar, compartir y sincronizar archivos: subidas en paralelo con progreso, carpetas, enlaces con contraseña y caducidad, y un cliente de escritorio por sockets que sincroniza carpetas del ordenador.':
      'Private cloud to store, share and sync files: parallel uploads with progress, folders, password-protected links with expiry dates, and a socket-based desktop client that syncs folders on your computer.',
    'Volante · Gestor de pacientes': 'Volante · Patient Manager',
    'Gestión de una consulta médica: pacientes, médicos, horarios, citas y recordatorios automáticos, con lista de espera, sala de espera e informe del mes. Los datos se guardan en SBD.':
      'Management for a medical practice: patients, doctors, schedules, appointments and automatic reminders, with a waiting list, a waiting room and a monthly report. Data is stored in SBD.',
    'Interior Design · Viviendas en 3D': 'Interior Design · 3D Homes',
    'Diseña tu casa en 3D como una maqueta: dibuja las estancias, abre puertas y ventanas, coloca muebles a medida, pinta las paredes y mira cómo entra el sol a cada hora. Con cuentas guardadas en SBD.':
      'Design your home in 3D like a scale model: draw the rooms, add doors and windows, place made-to-measure furniture, paint the walls and see how the sunlight comes in at any hour. Accounts are stored in SBD.',
    'shabit · Rutina de hábitos': 'shabit · Habit Routine',
    'App instalable para iPhone y Android que ordena tus hábitos por mañana, tarde y noche: se marcan con un toque, con rachas, temporizador, contador, recordatorios push y logros.':
      'Installable app for iPhone and Android that organises your habits into morning, afternoon and evening: tick them off with one tap, with streaks, a timer, a counter, push reminders and achievements.',
    'schat · Mensajería cifrada': 'schat · Encrypted Messaging',
    'Mensajería tipo WhatsApp con cifrado de extremo a extremo: entras con tu número de móvil y tienes chats, grupos, fotos, notas de voz, llamadas y videollamadas. Servidor en Python hecho a mano con sockets, hilos y procesos.':
      'WhatsApp-style messaging with end-to-end encryption: sign in with your mobile number and get chats, groups, photos, voice notes, voice and video calls. Hand-built Python server using sockets, threads and processes.',
    'BizScan: analiza la web de un competidor a partir de su URL. Descarga la página, la resume con Llama 3 en local (Ollama) y guarda cada análisis en tu cuenta.':
      'BizScan: analyses a competitor\'s website from its URL. It downloads the page, summarises it with Llama 3 running locally (Ollama) and saves every analysis to your account.',
    'Control horario para TAME Formación: fichaje desde un terminal, horarios teóricos, festivos, calendario y resumen semanal, y alertas cuando algo no cuadra. Con acceso para administración y para cada empleado.':
      'Time tracking for TAME Formación: clocking in from a terminal, planned schedules, public holidays, a weekly calendar and summary, and alerts when something doesn\'t add up. With access for admins and for each employee.',
    'Gestión de las prácticas en empresa (FCT) de los certificados de profesionalidad de Labora: alumnos, empresas y prácticas, con acuerdos y planes en PDF que se generan solos, avisos por correo y registro de cambios.':
      'Management of the work placements (FCT) for Labora\'s professional certificates: students, companies and placements, with agreements and plans generated as PDFs, email notifications and a change log.',
    'Selección de alumnos para los cursos de formación de TAME: inscripción pública con confirmación por correo y código QR, gestión de cursos y alumnos, ayuda de Llama 3 y exportación a CSV y Excel.':
      'Student selection for TAME\'s training courses: public sign-up with email confirmation and a QR code, course and student management, help from Llama 3 and CSV and Excel export.',
    's.menu: carta digital para restaurantes con código QR. El restaurante gestiona sus platos, Llama 3 redacta las descripciones y los clientes pueden preguntar a un chat sobre la carta.':
      's.menu: digital menu for restaurants with a QR code. The restaurant manages its dishes, Llama 3 writes the descriptions and customers can ask a chat about the menu.',
    's.hire: gestión de procesos de selección. Creas ofertas, subes los CV en PDF y Llama 3 en local valora cuánto encaja cada candidato; cada uno tiene su estado y sus notas.':
      's.hire: recruitment management. You create job offers, upload CVs as PDFs and Llama 3 running locally rates how well each candidate fits; each one has a status and notes.',
    'Chat con tus documentos: subes PDF, se indexan en ChromaDB y Llama 3 en local responde con lo que dicen. Con cuentas e historial por documento.':
      'Chat with your documents: upload PDFs, they are indexed in ChromaDB and Llama 3 running locally answers from what they say. With accounts and a history per document.',
    'AIMaintain: seguimiento de las soluciones de IA instaladas en clientes, con fichas de proyecto, comprobación de su estado y tickets de incidencias y mejoras.':
      'AIMaintain: follow-up of the AI solutions installed at clients, with project records, health checks and tickets for issues and improvements.',
    'AgendaAI: tareas y calendario de eventos con un asistente de Llama 3 en local que ayuda a organizar el trabajo.':
      'AgendaAI: tasks and an events calendar with a Llama 3 assistant running locally that helps you organise your work.',
    'PostVenta: tickets de soporte y pedidos con respuestas sugeridas por Llama 3, chat con el cliente, agentes e informes con gráficas.':
      'PostVenta: support tickets and orders with replies suggested by Llama 3, customer chat, agents and reports with charts.',
    'DataBridge: reúne en un solo panel los datos de ERP, CRM, RR. HH. y tienda online (facturas, pedidos, clientes, ventas, empleados y productos) a través de una API propia, con resúmenes de Llama 3.':
      'DataBridge: brings ERP, CRM, HR and online shop data (invoices, orders, customers, sales, employees and products) into a single dashboard through its own API, with summaries from Llama 3.',
    'AI Adoption System: cada empresa activa módulos de IA de un catálogo según su tamaño, sigue sus métricas y exporta un informe en PDF. Con panel de administración.':
      'AI Adoption System: each company switches on AI modules from a catalogue according to its size, tracks its metrics and exports a PDF report. With an admin panel.',
    'DigiAudit: cuestionario de madurez digital para empresas que puntúa cada área y da una nota global, con el historial de auditorías de cada empresa.':
      'DigiAudit: a digital maturity questionnaire for companies that scores each area and gives an overall mark, with each company\'s audit history.',
    'Juego multijugador en tiempo real (Socket.IO): un detective interroga a los sospechosos de un robo en el Café Noir, a los que da vida Llama 3.':
      'Real-time multiplayer game (Socket.IO): a detective questions the suspects of a robbery at the Café Noir, who are brought to life by Llama 3.',
    'BizCore: gestión para pequeñas empresas con clientes, productos y facturas, y un chat con Llama 3 para resolver dudas.':
      'BizCore: management for small businesses with customers, products and invoices, plus a Llama 3 chat to answer questions.',
    'CRMpro: clientes, interacciones y seguimientos, con las próximas acciones que sugiere Llama 3 a partir del historial de cada cliente.':
      'CRMpro: customers, interactions and follow-ups, with next steps suggested by Llama 3 from each customer\'s history.',
    's.productivity: tareas por equipo, registro diario de ánimo y concentración, y un análisis de la productividad hecho con Llama 3 y gráficas.':
      's.productivity: team tasks, a daily mood and focus check-in, and a productivity analysis made with Llama 3 and charts.',
    's.curriculums: recepción de currículos y solicitudes de RR. HH., con fases del proceso, favoritos, notas y un asistente con Llama 3.':
      's.curriculums: receives CVs and HR requests, with process stages, favourites, notes and a Llama 3 assistant.',
    'CopilotoPRO: subes la documentación interna de la empresa y los empleados preguntan a un chat con Llama 3 que responde a partir de ella.':
      'CopilotoPRO: upload the company\'s internal documentation and employees ask a Llama 3 chat that answers from it.',
    'DECIDE AI: panel que analiza datos históricos de ventas (KPI, ingresos mensuales, anomalías, previsión y comparativas) y da recomendaciones con IA en local.':
      'DECIDE AI: a dashboard that analyses historical sales data (KPIs, monthly revenue, anomalies, forecasts and comparisons) and gives recommendations with local AI.',
    's.satisfy: recoge opiniones de clientes y Llama 3 las puntúa y clasifica por sentimiento; el panel muestra los resultados con gráficas.':
      's.satisfy: collects customer reviews and Llama 3 scores them and classifies their sentiment; the dashboard shows the results with charts.',
    's.reports: sube un Excel con los datos de la empresa y Llama 3 redacta un informe ejecutivo con gráficas, que se descarga en PDF.':
      's.reports: upload an Excel file with company data and Llama 3 writes an executive report with charts, downloadable as a PDF.',
    'DocVault: gestión documental con carpetas y usuarios. Lee el texto de PDF e imágenes con OCR (Tesseract) y Llama 3 hace un resumen de cada documento.':
      'DocVault: document management with folders and users. It reads the text of PDFs and images with OCR (Tesseract) and Llama 3 summarises each document.',
    'email.automation: campañas de correo personalizadas con el nombre de cada contacto, a partir de una lista importada de Excel y enviadas por SMTP.':
      'email.automation: email campaigns personalised with each contact\'s name, from a list imported from Excel and sent over SMTP.',
    'WA·BOT: responde por WhatsApp (webhook) con una base de preguntas frecuentes que se edita desde un panel, con registro de conversaciones y estadísticas.':
      'WA·BOT: answers on WhatsApp (webhook) from a set of FAQs edited in an admin panel, with a conversation log and statistics.',
    's.pdf: herramientas PDF en la web al estilo de iLovePDF: unir, dividir, comprimir, rotar y proteger, y convertir entre PDF, Word y JPG.':
      's.pdf: iLovePDF-style web PDF tools: merge, split, compress, rotate and protect, and convert between PDF, Word and JPG.',
    's.pipeline: oportunidades de venta con actividades, alertas de negocio y un análisis de Llama 3 para cada una, con gráficas.':
      's.pipeline: sales opportunities with activities, business alerts and a Llama 3 analysis for each one, with charts.',
    'SegmentAI: clasifica a tus clientes con el modelo RFM (recencia, frecuencia y gasto), con importación y exportación de datos y gráficas por segmento.':
      'SegmentAI: groups your customers with the RFM model (recency, frequency and spend), with data import and export and charts per segment.',
    's.forecast: registras productos y ventas y prevé la demanda de los próximos meses con regresión lineal, con gráficas y ayuda de Llama 3.':
      's.forecast: record products and sales and it forecasts demand for the coming months with linear regression, with charts and help from Llama 3.',
    'Panel de empresa que calcula los KPI a partir de un Excel que importas (con plantilla para descargar), con analíticas, objetivos y perfil de usuario.':
      'Company dashboard that calculates KPIs from an Excel file you import (with a downloadable template), with analytics, goals and a user profile.',
    'ReplyBot: cada empresa carga sus preguntas frecuentes por categorías y un chat público responde a sus clientes con Llama 3, con historial de conversaciones.':
      'ReplyBot: each company loads its FAQs by category and a public chat answers its customers with Llama 3, with a conversation history.',
    's.chat: chatbot de atención al cliente con Llama 3 para la web y WhatsApp, con canales, conversaciones y estadísticas en un panel.':
      's.chat: customer service chatbot with Llama 3 for websites and WhatsApp, with channels, conversations and statistics in a dashboard.',
    'DocExtract: saca los datos de facturas, contratos, albaranes, tickets o nóminas en PDF o imagen con OCR y Llama 3 en local, sin mandarlos a la nube, y los exporta.':
      'DocExtract: pulls the data out of invoices, contracts, delivery notes, receipts or payslips in PDF or image form with OCR and Llama 3 running locally, without sending them to the cloud, and exports it.',
    'DocSort: subes documentos y los clasifica solo como contrato, factura, albarán o administrativo según su nombre, con búsqueda, descarga y recuperación de contraseña.':
      'DocSort: upload documents and it sorts them automatically into contracts, invoices, delivery notes or admin papers by their name, with search, download and password recovery.',
    'Script en Python que convierte apuntes en Markdown en artículos de blog: Llama 3 redacta uno por cada apartado y se guardan en SQLite.':
      'Python script that turns Markdown notes into blog posts: Llama 3 writes one for each section and they are saved to SQLite.',
    'Landing de un curso de IA en directo con los textos y el SEO en un JSON que se edita desde un panel con inicio de sesión.':
      'Landing page for a live AI course, with its copy and SEO stored in a JSON file edited from a password-protected panel.',
    'Panel en PHP para ver y editar las tablas de la base de datos de la web de Thais Esteve.':
      'PHP panel to view and edit the database tables behind Thais Esteve\'s website.',
    'Tienda de juguetes recortables en PHP con SEO en cada página (título, descripción, canónica y robots), carrito, buscador y panel de administración.':
      'Cut-out toy shop in PHP with SEO on every page (title, description, canonical and robots), a cart, search and an admin panel.',
    'Scraper en Python que recorre las fichas de perros de una protectora y guarda los datos en CSV y JSON, organizado en módulos de descarga, análisis y guardado.':
      'Python scraper that goes through an animal shelter\'s dog profiles and saves the data as CSV and JSON, split into download, parsing and storage modules.',
    'Tienda de juguetes recortables en PHP con catálogo por categorías, buscador, carrito y panel de administración de productos.':
      'Cut-out toy shop in PHP with a catalogue by category, search, a cart and a product admin panel.',
    'Versión rediseñada del escaparate de la tienda de juguetes recortables: portada, categorías, ficha de producto, buscador y carrito.':
      'Redesigned shop front for the cut-out toy store: home page, categories, product pages, search and a cart.',
    'Tienda de productos para mascotas en PHP con catálogo, carrito y compra, y un panel de administración para crear, editar y borrar productos.':
      'Pet supplies shop in PHP with a catalogue, cart and checkout, plus an admin panel to create, edit and delete products.',
    'Tienda online de productos para mascotas en PHP: catálogo, ficha de producto, carrito y proceso de compra.':
      'Online pet supplies shop in PHP: catalogue, product pages, cart and checkout.',
    'Web en PHP y MySQL con artículos en Markdown y un escritorio de administración con inicio de sesión.':
      'PHP and MySQL website with Markdown articles and a password-protected admin dashboard.',
    'JVpug: motor de plantillas en PHP al estilo de Pug, que convierte una sintaxis con sangría y variables en HTML.':
      'JVpug: a Pug-style template engine in PHP that turns indented syntax with variables into HTML.',
    'Página del lenguaje de programación Logos en 11 idiomas, con un motor de traducción en PHP que lee los textos de un CSV.':
      'Page for the Logos programming language in 11 languages, with a PHP translation engine that reads the copy from a CSV file.',
    'Microchat en PHP sobre animales que responde con Llama 3 en local mediante Ollama.':
      'PHP microchat about animals that answers with Llama 3 running locally through Ollama.',
    'Chat web en PHP con Llama 3 en local (Ollama) para consultas de nutrición y dietética, con varios modos de respuesta.':
      'PHP web chat with Llama 3 running locally (Ollama) for nutrition and diet questions, with several answer modes.',
    'Web de una protectora con los animales en adopción, leídos de un XML, y una ficha para cada uno.':
      'Animal shelter website listing the animals up for adoption, read from an XML file, with a profile for each one.',
    'Lee un buzón de correo por IMAP desde PHP y publica los mensajes como entradas de un blog.':
      'Reads a mailbox over IMAP from PHP and publishes the messages as blog posts.',
    'CRM en PHP: formulario público para captar contactos y un panel con inicio de sesión para seguirlos por estado, en español e inglés.':
      'PHP CRM: a public form to capture leads and a password-protected panel to track them by status, in Spanish and English.',
    'Convierte un currículum en PDF a Markdown y lo resume con Llama 3 en local mediante Ollama.':
      'Converts a PDF CV to Markdown and summarises it with Llama 3 running locally through Ollama.',
    'Script en Python que descarga las fotos de los perros de una protectora (requests y BeautifulSoup) y guarda un informe en JSON.':
      'Python script that downloads the photos of an animal shelter\'s dogs (requests and BeautifulSoup) and saves a JSON report.',
    'Envío de un correo en HTML con imagen para la fotógrafa Thais Esteve, hecho con Python y SMTP.':
      'Sends an HTML email with an image for photographer Thais Esteve, built with Python and SMTP.',
    'Cobertura · Señal WiFi en paralelo': 'Cobertura · Parallel WiFi Signal',
    'Dibujas el plano de tu casa y calcula dónde poner el router WiFi y un repetidor, repartiendo el trabajo entre varios procesos. La web muestra una ejecución real grabada.':
      'Draw your home floor plan and it works out where to put the WiFi router and a repeater, sharing the work across several processes. The website shows a recording of a real run.',
    'Multiproceso': 'Multiprocessing',
    'Despiece · Puzle 3D de tornillos': 'Despiece · 3D Screw Puzzle',
    'Juego móvil en 3D en el que desatornillas 45 juguetes cada vez más difíciles, hecho sobre Telón, un framework móvil propio. Se instala como app y funciona sin conexión.':
      'Mobile 3D game where you unscrew 45 increasingly difficult toys, built on Telón, my own mobile framework. It installs as an app and works offline.',
    'SBD · Motor de bases de datos propio': 'SBD · My Own Database Engine',
    'Motor de bases de datos escrito desde cero en Python con su propio lenguaje de consultas en español, sin SQL: varias bases, consola, panel web y API para Python, JavaScript y PHP.':
      'Database engine written from scratch in Python with its own Spanish query language (no SQL): multiple databases, console, web panel and API for Python, JavaScript and PHP.',
    'Gestor de Inventario': 'Inventory Manager',
    'Serenia · Reproductor multimedia': 'Serenia · Media Player',
    'Reproductor de música y vídeo para el navegador al estilo de Spotify, sobre una librería multimedia propia (Kroma): etiquetas y carátulas, ecualizador, letras sincronizadas, efectos de vídeo y app instalable.':
      'Spotify-style music and video player for the browser, built on my own media library (Kroma): tags and cover art, equaliser, synced lyrics, video effects and an installable app.',
    'Sistema de Gestión Empresarial · ERP-CRM': 'Business Management System · ERP-CRM',
    'Mini ERP-CRM con clientes, pedidos, facturación con rectificativas, compras, control de stock, usuarios con roles y copias de seguridad.':
      'Mini ERP-CRM with customers, orders, invoicing with credit notes, purchasing, stock control, role-based users and backups.',
    'Interfaz de usuario personalizada desarrollada con HTML, CSS y JavaScript.':
      'Custom user interface built with HTML, CSS and JavaScript.',

    // ---- experiencia
    'Trayectoria': 'Career', 'profesional': 'so far',
    '13/05/2026 — 16/06/2026 · Prácticas': '13/05/2026 — 16/06/2026 · Internship',
    'Programadora': 'Developer',
    '100 horas de prácticas de programación': '100-hour programming internship',
    'Desarrollo de 3 programas de gestión para la automatización de procesos administrativos':
      'Built 3 management programs to automate administrative processes',
    '2022 — Actual': '2022 — Present', 'Administrativa': 'Administrative Assistant',
    'Atención telefónica y presencial': 'Phone and in-person customer service',
    'Gestión documental e informes': 'Document management and reporting',
    'Marketing y redes sociales': 'Marketing and social media',
    'Plan de igualdad empresarial': 'Company equality plan',
    '3 meses · Plan Social': '3 months · Social employment plan',
    'NEMASA · Ayuntamiento': 'NEMASA · City Council',
    'Control de fichajes': 'Time and attendance control',
    'Documentación e informes': 'Documentation and reports',
    '3 meses · Prácticas': '3 months · Internship',
    'Gestión documental': 'Document management',
    'Redacción de comunicaciones': 'Writing communications',
    'Búsqueda de información': 'Information research',

    // ---- formación
    'Formación': 'Learning', 'Educación &': 'Education &', 'conocimiento': 'knowledge',
    'Formación académica': 'Academic background',
    'Desarrollo de aplicaciones multiplataforma': 'Cross-Platform Application Development (DAM)',
    'Cursando actualmente': 'Currently studying',
    'Técnico Auxiliar Administrativo': 'Administrative Assistant Technician',
    'Educación Secundaria': 'Secondary Education',
    'Idiomas': 'Languages', 'Español': 'Spanish', 'Nativo': 'Native', 'Valenciano': 'Valencian',
    'Alto': 'Advanced', 'Inglés': 'English', 'A2 · En progreso': 'A2 · Improving',
    'Formación complementaria': 'Additional training',
    'IA aplicada a la empresa': 'AI applied to business', 'Planes de igualdad': 'Equality plans',
    'Gestión SEM': 'SEM management', 'Social Media nivel 1 y 2': 'Social Media levels 1 & 2',
    'Mecanografía avanzada': 'Advanced touch typing', 'Office avanzado': 'Advanced Office',

    // ---- contacto
    '¿Trabajamos': 'Shall we', 'juntos?': 'work together?',
    'Estoy disponible para proyectos, colaboraciones y nuevas oportunidades. Escríbeme sin compromiso.':
      "I'm available for projects, collaborations and new opportunities. Feel free to get in touch.",
    'Instalar app': 'Install app', '📲 Instalar app': '📲 Install app',
    'Teléfono': 'Phone', 'Ubicación': 'Location', 'Enviar mensaje': 'Send a message',

    // ---- estética nueva: destacados, stack, pie
    'IA y marketing': 'AI & marketing',
    '# stack.py · lo que uso para construir cosas ✨': '# stack.py · what I use to build things ✨',
    '"tecnologías y aprendiendo más 🚀"': '"technologies and still learning 🚀"',
    'tecnologías y aprendiendo más 🚀': 'technologies and still learning 🚀',
    'Código Python con las tecnologías que uso': 'Python code with the technologies I use',
    'serena@portafolio': 'serena@portfolio',
    'Nivel 3 de 5': 'Level 3 of 5', 'Nivel 4 de 5': 'Level 4 of 5',
    'Enlaces del pie': 'Footer links',

    // ---- atributos (aria-label, alt…)
    'Abrir menú': 'Open menu',
    'Ilustración de Serena con su portátil': 'Illustration of Serena with her laptop',
    'Páginas de proyectos': 'Project pages',
    'Filtrar proyectos': 'Filter projects',
    'Cambiar idioma': 'Change language',
    'Cambiar a modo oscuro': 'Switch to dark mode',
    'Cambiar a modo claro': 'Switch to light mode',

    // ---- filtros de proyectos (los crea el JS)
    'Todos': 'All', 'Web': 'Web', 'Juegos y 3D': 'Games & 3D',

    // ---- metadatos
  };

  // Cada idioma tiene su página: / (español) y /en/ (inglés, generada por
  // scripts/build.py con este mismo diccionario). Aquí solo se traducen los
  // textos que crea el JavaScript (filtros, paginación…) y se cambia de página.
  var lang = document.documentElement.lang === 'en' ? 'en' : 'es';

  function t(es) { return lang === 'en' && EN[es] ? EN[es] : es; }

  function setLang(l) {
    l = l === 'en' ? 'en' : 'es';
    try { localStorage.setItem('lang', l); } catch (e) { /* sin almacenamiento */ }
    if (l === lang) return;
    // desde / se va a en/ y desde /en/ se vuelve a ../ (funciona también en local)
    location.href = (lang === 'en' ? '../' : 'en/') + location.hash;
  }

  window.I18N = {
    t: t,
    setLang: setLang,
    get lang() { return lang; },
    EN: EN
  };
})();
