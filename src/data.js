// Contenido de la web. Para actualizarla se edita este archivo y se ejecuta `node build.js`.
// Los datos proceden del expediente de méritos (certificados) y, para las publicaciones, de Crossref.

const persona = {
  nombre: "Lorena Lozano Plata",
  cargo: "Profesora Titular de Universidad",
  universidad: "Universidad de Alcalá",
  departamento: "Ciencias de la Computación",
  area: "Ciencia de la Computación e Inteligencia Artificial",
  centro: "Escuela Politécnica Superior",
  url: "https://lorenalozano.github.io/web-lorena-lozano/", // dirección pública; cambiar si se publica en otra
  lema: "Simulación electromagnética, trazado de rayos e inteligencia artificial para defensa y aeronáutica, espacio, automoción, telecomunicaciones, energía y medicina",
  correo: "lorena.lozano@uah.es",
  direccion: ["Departamento de Ciencias de la Computación", "Escuela Politécnica Superior, Universidad de Alcalá", "Campus Científico-Tecnológico, Ctra. Madrid-Barcelona, km 33,6", "28805 Alcalá de Henares (Madrid)"],
  grupo: { nombre: "Grupo de Electromagnetismo Computacional (GEC)", url: "https://lorenalozano.github.io/web-gec/" },
  portal: "https://portalcientifico.uah.es/investigadores/150820/detalle",
  perfiles: [
    ["Portal científico UAH", "https://portalcientifico.uah.es/investigadores/150820/detalle"],
    ["ORCID", "https://orcid.org/0000-0002-0137-7868"],
    ["Google Scholar", "https://scholar.google.com/citations?user=3CMD69MAAAAJ"],
    ["Scopus", "https://www.scopus.com/authid/detail.url?authorId=7007164964"],
    ["Web of Science", "https://www.webofscience.com/wos/author/record/L-5333-2015"],
    ["Dialnet", "https://dialnet.unirioja.es/servlet/autor?codigo=4828099"],
    ["LinkedIn", "https://www.linkedin.com/in/lorena-lozano-plata-b484b12a/"]
  ],
  bio: [
    "Construyo herramientas de cálculo que resuelven problemas reales de ingeniería. Soy ingeniera de Telecomunicación y doctora por la Universidad de Alcalá, donde doy clase desde hace casi veinte años. Hoy soy Profesora Titular y subdirectora del Departamento de Ciencias de la Computación, e investigo en el Grupo de Electromagnetismo Computacional (GEC).",
    "Llevo más de veinte años estudiando cómo simular, rápido y bien, lo que les pasa a las ondas electromagnéticas cuando se encuentran con objetos grandes y complejos: aviones, barcos, coches o aerogeneradores. Mi especialidad son los métodos de alta frecuencia y el trazado de rayos.",
    "En 2010 cofundé newFASANT para llevar ese software al mercado. Altair la compró en 2019, su tecnología forma parte hoy del simulador Feko y seguimos colaborando con ellos. Ahora aplico la misma forma de trabajar a dos campos en los que puede marcar la diferencia: la guerra electrónica en el sector aeroespacial, como investigadora principal de la Cátedra ENIA IA3 con Indra, y la imagen médica por microondas, con el proyecto SELENE.",
    "Mismo método, problemas nuevos. Si trabajas en defensa, tecnología médica o simulación, me encantará hablar contigo."
  ]
};

const lineas = [
  { titulo: "Trazado de rayos y métodos de alta frecuencia", texto: "Óptica física, GO/UTD y SBR para calcular la sección radar, las antenas embarcadas y los reflectores. Es el tema de mi tesis y el hilo de casi toda mi investigación: descartar pronto los rayos que no cuentan y reutilizar los cálculos que se repiten.", etiquetas: ["PO", "GO/UTD", "RCS", "Antenas embarcadas"] },
  { titulo: "Propagación, canal radio y radar del automóvil", texto: "Simulación del canal radio en ciudades, en interiores y en enlaces por satélite, de las comunicaciones entre vehículos y con la infraestructura, y de los radares y sensores de ultrasonidos del coche.", etiquetas: ["V2X", "Radar FMCW", "Canal radio"] },
  { titulo: "Antenas, radomos y aerogeneradores", texto: "Análisis de antenas junto con la estructura en la que van montadas, diseño de radomos y estudio de las interferencias que causan los parques eólicos en radares y radioenlaces.", etiquetas: ["Radomos", "Reflectores", "Efecto Doppler"] },
  { titulo: "Métodos híbridos y computación paralela", texto: "Combinación de métodos rigurosos (MoM, MLFMA, CBFM) con métodos asintóticos, y paralelización de los algoritmos en ordenadores multiprocesador y GPU.", etiquetas: ["MLFMA", "CBFM", "HPC", "GPU"] },
  { titulo: "Inteligencia artificial aplicada al radar", texto: "Redes convolucionales para clasificar aeronaves con datos de sección radar e imágenes ISAR, y para estimar la dirección de llegada de varias señales con ruido. Los modelos se entrenan con datos sintéticos que generan las herramientas del grupo.", etiquetas: ["CNN", "ISAR", "DOA", "Datos sintéticos"] },
  { titulo: "Imagen médica por microondas (SELENE)", texto: "Línea nueva. Une la simulación electromagnética con el procesamiento del lenguaje natural, los grafos de conocimiento y los gemelos digitales para estudiar cuándo se puede detectar un tumor con microondas, con el sarcoma como caso de uso y la colaboración clínica del Hospital General Universitario Gregorio Marañón. Es el tema del proyecto SELENE, solicitado a la Agencia Estatal de Investigación en 2026.", etiquetas: ["Microondas", "Gemelo digital", "Grafos de conocimiento", "PLN"] },
  { titulo: "Aceleración del trazado de rayos con bases de datos espaciales", texto: "Uso de bases de datos relacionales e índices espaciales (PostgreSQL y PostGIS) para guardar la geometría y acelerar el trazado de rayos y la integral de óptica física en ordenadores de sobremesa.", etiquetas: ["PostGIS", "Índices espaciales", "SQL"] }
];

// ---------- Trayectoria ----------
const formacion = [
  { anio: "2006", t: "Doctora por la Universidad de Alcalá", m: "Sobresaliente cum laude. Tesis: «Desarrollo de técnicas de aceleración de trazados de rayos para la reducción del coste computacional asociado al análisis de la sección radar utilizando óptica física». Directores: Francisco Sáez de Adana y Óscar Gutiérrez." },
  { anio: "2002", t: "Ingeniera de Telecomunicación", m: "Universidad de Alcalá" },
  { anio: "2000", t: "Ingeniera Técnica de Telecomunicación, especialidad en Sistemas de Telecomunicación", m: "Universidad de Alcalá" }
];
const puestos = [
  { anio: "2018 –", t: "Profesora Titular de Universidad", m: "Departamento de Ciencias de la Computación, Universidad de Alcalá. Desde el 20 de julio de 2018." },
  { anio: "2007 – 2018", t: "Profesora Titular de Universidad interina", m: "Departamento de Ciencias de la Computación, Universidad de Alcalá. Desde el 13 de octubre de 2007." },
  { anio: "2007", t: "Profesora asociada", m: "Departamento de Ciencias de la Computación, Universidad de Alcalá. Del 23 de mayo al 30 de junio de 2007." },
  { anio: "1999 – 2007", t: "Becaria e investigadora contratada", m: "Universidad de Alcalá, en proyectos y contratos de electromagnetismo computacional." }
];
const estancias = [
  { anio: "2004", t: "Arizona State University (EE. UU.), Faculty Research Associate", m: "Seis meses, del 31 de mayo al 30 de noviembre, en el grupo del Prof. Rodolfo E. Díaz (Departamento de Ingeniería Eléctrica). De ese trabajo salió una patente estadounidense." }
];
const reconocimientos = [
  { titulo: "Tres sexenios de investigación", texto: "Periodos 2006-2011, 2012-2017 y 2018-2023, reconocidos por la CNEAI." },
  { titulo: "Tres quinquenios docentes", texto: "Reconocidos por la Universidad de Alcalá." },
  { titulo: "Docencia «Muy Favorable»", texto: "Programa DOCENTIA de la Universidad de Alcalá, en las evaluaciones de 2016-17 y 2021-22." },
  { titulo: "Premio a la idea empresarial uLENDING", texto: "Segundo accésit del 10.º Concurso de Ideas para la Creación de Empresas de Base Tecnológica de la UAH (convocatoria de 2017)." }
];

// ---------- Proyectos competitivos ----------
const proyectosIP = [
  { portal: "proyectos/866315/detalle", titulo: "Cátedra ENIA de Inteligencia Artificial en Aeronáutica y Aeroespacio (IA3)", periodo: "2024 – 2027", financiador: "Programa de Cátedras ENIA, con Indra", referencia: "TSI-100920-2023-1", nota: "Investigadora principal desde febrero de 2025. Responsable del paquete de trabajo 6, inteligencia artificial para guerra electrónica, y subdirectora del Comité de Dirección." },
  { portal: "proyectos/733677/detalle", titulo: "Mejora y aplicaciones de herramientas para el análisis y diseño de sistemas radio en seguridad vial y comunicaciones de vehículos (SIMUVIAL)", periodo: "2023 – 2025", financiador: "Junta de Comunidades de Castilla-La Mancha y FEDER", referencia: "SBPLY/21/180501/000264", nota: "Investigadora principal junto con Iván González." },
  { portal: "proyectos/122190/detalle", titulo: "Desarrollo de algoritmos electromagnéticos avanzados aplicados a problemas realistas de la industria automovilística", periodo: "2018 – 2019", financiador: "Universidad de Alcalá", referencia: "CCG2018/EXP-049" },
  { portal: "proyectos/123664/detalle", titulo: "Paralelización avanzada de técnicas asintóticas de alta frecuencia en sistemas multiprocesador", periodo: "2016 – 2018", financiador: "Universidad de Alcalá", referencia: "CCG2016/EXP-065" },
  { portal: "proyectos/123525/detalle", titulo: "Herramienta de ordenador para simulaciones electromagnéticas de escenarios realistas y dinámicos", periodo: "2013 – 2015", financiador: "Universidad de Alcalá", referencia: "CCG2013/EXP-081" },
  { portal: "proyectos/119897/detalle", titulo: "Mejora de una herramienta para el cálculo de la dispersión electromagnética de plataformas con aerogeneradores", periodo: "2011 – 2012", financiador: "Comunidad de Madrid y Universidad de Alcalá", referencia: "CCG10-UAH/TIC-5981" },
  { portal: "proyectos/120240/detalle", titulo: "Mejora de la herramienta FASANT para analizar múltiples reflectores y arrays", periodo: "2009 – 2010", financiador: "Comunidad de Madrid y Universidad de Alcalá", referencia: "CCG08-UAH/TIC-4023" }
];
const proyectosMiembro = [
  { portal: "proyectos/126039/detalle", titulo: "Avances en el diseño y análisis de sistemas radiantes inteligentes (SMARTSIM)", periodo: "2021 – 2025", financiador: "Agencia Estatal de Investigación", referencia: "PID2020-114362RB-I00" },
  { portal: "proyectos/125004/detalle", titulo: "Desarrollo de métodos avanzados de simulación para problemas electromagnéticos (AVANTSIM)", periodo: "2021 – 2022", financiador: "Universidad de Alcalá" },
  { portal: "proyectos/123594/detalle", titulo: "Herramienta de simulación electromagnética híbrida para el análisis de escenarios de gran tamaño", periodo: "2020 – 2022", financiador: "Universidad de Alcalá", referencia: "CCG20/IA-063" },
  { portal: "proyectos/123027/detalle", titulo: "Herramienta para el análisis y diseño de sistemas radio en seguridad vial y comunicaciones de vehículos (SEGUVIAL)", periodo: "2018 – 2022", financiador: "Junta de Comunidades de Castilla-La Mancha y FEDER", referencia: "SBPLY/17/180501/0000433" },
  { portal: "proyectos/126184/detalle", titulo: "Avance en la solución de problemas electromagnéticos multiescala (MULTIESCALA)", periodo: "2018 – 2021", financiador: "Agencia Estatal de Investigación", referencia: "TEC2017-89456-R" },
  { portal: "proyectos/119971/detalle", titulo: "Herramienta de simulación electromagnética basada en la reducción de la complejidad del método de las funciones base característica y esquemas avanzados de paralelización", periodo: "2017 – 2019", financiador: "Universidad de Alcalá", referencia: "CCGP2017/EXP-043" },
  { portal: "proyectos/125923/detalle", titulo: "Modelado de canal para aplicaciones aeronáuticas y en tráfico urbano (MOCATU)", periodo: "2014 – 2017", financiador: "Plan Estatal de I+D+i", referencia: "TEC2013-46587-R" },
  { portal: "proyectos/121140/detalle", titulo: "Mejora y aplicación de herramientas de ordenador para el análisis y optimización de sistemas radio", periodo: "2011 – 2014", financiador: "Plan Nacional de I+D+i", referencia: "TEC2010-15706" },
  { portal: "proyectos/125147/detalle", titulo: "Diseño, fabricación y medida de antenas conformadas embarcadas", periodo: "2012 – 2013", financiador: "Universidad de Alcalá", referencia: "UAH2011/EXP-014" },
  { portal: "proyectos/120460/detalle", titulo: "Conceptos y tecnologías para el desarrollo de servicios contextuales (CONTEXTS / MADRINET II)", periodo: "2010 – 2014", financiador: "Comunidad de Madrid", referencia: "S2009/TIC-1485" },
  { portal: "proyectos/124245/detalle", titulo: "Desarrollo de simuladores para el análisis y diseño de sistemas radiantes y dispersión", periodo: "2010 – 2013", financiador: "Junta de Comunidades de Castilla-La Mancha", referencia: "PPII10-0192-0083" },
  { portal: "proyectos/125604/detalle", titulo: "Terahertz Technology for Electromagnetic Sensing Applications (TeraSense)", periodo: "2008 – 2013", financiador: "Programa Consolider-Ingenio 2010", referencia: "CSD2008-00068" },
  { portal: "proyectos/122855/detalle", titulo: "Herramientas avanzadas de ordenador para el análisis y diseño de antenas y compatibilidad electromagnética", periodo: "2007 – 2010", financiador: "Plan Nacional de I+D+i", referencia: "TEC2007-66164" },
  { portal: "proyectos/122779/detalle", titulo: "Herramienta de simulación para el análisis y optimización de antenas embarcadas sobre estructuras complejas", periodo: "2008", financiador: "", referencia: "" },
  { portal: "proyectos/124089/detalle", titulo: "Multidisciplinary Advanced Research in User-Centric Wireless Network Enabling Technologies", periodo: "2006 – 2009", financiador: "Comunidad de Madrid", referencia: "S-0505/TIC/0255" },
  { titulo: "Servicios seguros por satélite en movilidad (SESAMO)", periodo: "2006 – 2008", financiador: "Ministerio de Industria, Turismo y Comercio", referencia: "FIT-350503-2006-3" },
  { portal: "proyectos/121387/detalle", titulo: "Desarrollo de técnicas numéricas novedosas para el análisis de problemas electromagnéticos sobre estructuras eléctricamente grandes", periodo: "2006", financiador: "Comunidad de Madrid", referencia: "2005/005" },
  { portal: "proyectos/119709/detalle", titulo: "Herramientas de ordenador para el análisis de problemas electromagnéticos de radiación y dispersión que requieren técnicas de multirresolución y supercompresión con geometrías arbitrarias", periodo: "2004 – 2007", financiador: "Plan Nacional de I+D+i", referencia: "TEC2004-03187" },
  { portal: "proyectos/124802/detalle", titulo: "Diseño y evaluación de técnicas MIMO en redes inalámbricas comerciales (MIMOWIFI)", periodo: "2004 – 2005", financiador: "Programa PROFIT", referencia: "FIT-330200-2004-190" },
  { titulo: "Diseño, producción y comercialización de nuevas antenas para terminales y estaciones base de tercera generación (DISMOVIL3G)", periodo: "2001 – 2003", financiador: "Programa PROFIT", referencia: "FIT070000-2001" }
];

// ---------- Contratos con empresas ----------
const contratosIP = [
  { portal: "proyectos/125742/detalle", titulo: "Enhanced Algorithms for Computational Electromagnetics. Fast Methods", periodo: "2019 – 2026", financiador: "Altair Engineering (hoy Siemens)", referencia: "182/2019" },
  { portal: "proyectos/126740/detalle", titulo: "Métodos de simulación electromagnética de alta frecuencia", periodo: "2017 – 2020", financiador: "newFASANT", referencia: "138/2017" },
  { portal: "proyectos/124238/detalle", titulo: "Técnicas de medidas de antenas en campo cercano en régimen continuo y pulsado", periodo: "2011 – 2012", financiador: "newFASANT", referencia: "145/2011" }
];
const contratosMiembro = [
  { portal: "proyectos/124541/detalle", titulo: "Enhanced Algorithms for Computational Electromagnetics. Graphical User Interfaces", periodo: "2020 – 2026", financiador: "Altair Engineering", referencia: "27/2020" },
  { portal: "proyectos/125827/detalle", titulo: "Enhanced Algorithms for Computational Electromagnetics. Integration", periodo: "2019 – 2026", financiador: "Altair Engineering", referencia: "179/2019" },
  { portal: "proyectos/125027/detalle", titulo: "Enhanced Algorithms for Computational Electromagnetics. Mathematical Basis", periodo: "2019 – 2026", financiador: "Altair Engineering", referencia: "181/2019" },
  { portal: "proyectos/125478/detalle", titulo: "Enhanced Algorithms for Computational Electromagnetics. Parallelization", periodo: "2019 – 2026", financiador: "Altair Engineering", referencia: "183/2019" },
  { portal: "proyectos/126942/detalle", titulo: "Advanced Algorithms for Computational Electromagnetics", periodo: "2019 – 2025", financiador: "Altair Engineering", referencia: "180/2019" },
  { portal: "proyectos/125214/detalle", titulo: "Investigación de técnicas de paralelización de simuladores electromagnéticos", periodo: "2017 – 2020", financiador: "newFASANT", referencia: "142/2017" },
  { portal: "proyectos/125402/detalle", titulo: "Investigación de precondicionadores para grandes matrices", periodo: "2017 – 2020", financiador: "newFASANT", referencia: "141/2017" },
  { portal: "proyectos/121462/detalle", titulo: "Cálculo de la propagación radio entre vehículos en la banda de 5,9 GHz", periodo: "2016 – 2017", financiador: "Advanced Automotive Antennas", referencia: "29/2016" },
  { portal: "proyectos/126879/detalle", titulo: "Medida de dos antenas en la banda de 28 GHz", periodo: "2016", financiador: "Inster", referencia: "70/2016" },
  { titulo: "Módulo newFASANT para el análisis de reflectarrays", periodo: "2016", financiador: "NASA Jet Propulsion Laboratory" },
  { titulo: "Módulo newFASANT para el análisis de radomos y superficies selectivas en frecuencia", periodo: "2015 – 2019", financiador: "Advance System Laboratory (India)" },
  { titulo: "Actualización de los simuladores FASANT y Doppler para radares de automoción", periodo: "2013 – 2017", financiador: "Volvo Car" },
  { portal: "proyectos/125325/detalle", titulo: "Método de los momentos para el análisis de antenas en estructuras complejas", periodo: "2012 – 2013", financiador: "newFASANT", referencia: "96/2012" },
  { portal: "proyectos/125324/detalle", titulo: "Medidas de antena en campo cercano en régimen continuo y en régimen pulsado", periodo: "2012 – 2013", financiador: "newFASANT", referencia: "97/2012" },
  { titulo: "Electromagnetic simulations for aeronautical satellite communications channel model", periodo: "2011 – 2012", financiador: "Agencia Espacial Europea (ESA/ESTEC)" },
  { portal: "proyectos/123455/detalle", titulo: "Viabilidad de un nuevo sistema avanzado de protección de peatones", periodo: "2010 – 2011", financiador: "Robert Bosch España", referencia: "24/2011" },
  { portal: "proyectos/127919/detalle", titulo: "Adaptación de la cámara anecoica de la UAH", periodo: "2010", financiador: "EADS CASA Espacio", referencia: "77/2010 y 22/2011" },
  { portal: "proyectos/127217/detalle", titulo: "Medida de antena doble tribanda en cámara anecoica", periodo: "2010", financiador: "Telnet Redes Inteligentes", referencia: "89/2010" },
  { portal: "proyectos/125777/detalle", titulo: "Estudios de compatibilidad electromagnética e interferencias para aeronaves no tripuladas (proyecto SINTONIA)", periodo: "2009 – 2011", financiador: "Xtreme Satellite Communications", referencia: "26/2010" },
  { portal: "proyectos/121900/detalle", titulo: "Cálculo del campo dispersado por un aerogenerador con técnicas asintóticas y rigurosas", periodo: "2009 – 2010", financiador: "Acciona Energía", referencia: "91/2009" },
  { portal: "proyectos/125515/detalle", titulo: "Simulation of the Satellite to Indoor Propagation Channel at L and S Bands", periodo: "2009", financiador: "GMV Aerospace and Defence" },
  { portal: "proyectos/128379/detalle", titulo: "Estudio de medida de antena en cámara anecoica", periodo: "2009", financiador: "Acorde Technologies" },
  { portal: "proyectos/127921/detalle", titulo: "Formación en propagación radioeléctrica", periodo: "2009", financiador: "INECO" },
  { titulo: "Simulación numérica de las interacciones entre antena y estructura con métodos asintóticos", periodo: "2007 – 2008", financiador: "EADS-CCR" }
];
// Contratos de la etapa de becaria e investigadora en formación (antes del doctorado, 2006)
const contratosFormacion = [
  { titulo: "Simulador de sección radar", periodo: "2005 – 2006", financiador: "INTA" },
  { titulo: "Técnicas híbridas de simulación de campos electromagnéticos para compatibilidad electromagnética", periodo: "2005 – 2007", financiador: "Tecnológica" },
  { titulo: "Licencias y soporte del código FASCRO", periodo: "2005 – 2006", financiador: "EADS Deutschland" },
  { titulo: "Capacidad industrial en furtividad electromagnética para el programa ETAP", periodo: "2004 – 2005", financiador: "Ministerio de Defensa" },
  { titulo: "Conducción y radiación de ondas electromagnéticas mediante sistemas de tubos", periodo: "2004 – 2005", financiador: "Uralita Sistemas de Tuberías" },
  { titulo: "Target and Target Background Modelling and Validation for High Resolution Radar", periodo: "2003 – 2006", financiador: "Ministerio de Defensa" },
  { titulo: "Paneles y materiales de construcción con propiedades aislantes frente a campos electromagnéticos", periodo: "2002 – 2005", financiador: "Uralita Nuevas Tecnologías" },
  { titulo: "Improvement of the Computer Code FASANT to Fulfil the Needs of CNES", periodo: "2002 – 2003", financiador: "CNES, agencia espacial francesa" },
  { titulo: "Licencias, soporte y mantenimiento del código FASANT", periodo: "2002 – 2003", financiador: "EADS-CCR" },
  { titulo: "FASANT: Custom Radio Frequency Ray Tracing Software", periodo: "2002 – 2003", financiador: "Drexel University (EE. UU.)" },
  { titulo: "Medidas de antenas de satélites y mejora del programa SIMCOR para antenas embarcadas", periodo: "2002 – 2003", financiador: "EADS CASA Espacio" },
  { titulo: "Análisis de antenas sobre aeronaves", periodo: "2001", financiador: "Mitsubishi Heavy Industries y Kawasaki Heavy Industries" },
  { titulo: "Efecto del entorno en el diagrama de radiación y asesoría sobre antenas embarcadas", periodo: "2000 – 2001", financiador: "Elta" },
  { titulo: "Códigos para el análisis de antenas embarcadas y en entornos complejos", periodo: "2001", financiador: "Seoul National University y Nanyang Technological University" },
  { titulo: "Análisis de la propagación en entornos urbanos", periodo: "2001", financiador: "DASA" },
  { titulo: "Cálculo de la sección radar de blancos con cavidades y materiales multicapa (TOTAL92 y TOTAL2000)", periodo: "1999 – 2001", financiador: "EADS CASA" },
  { titulo: "Electromagnetic Kernel of FASCRO for the Computation of RCS of Complex Bodies", periodo: "2000", financiador: "FGAN (Alemania)" },
  { titulo: "Técnicas GTD y geometría NURBS para la interfaz EMC2000", periodo: "2000", financiador: "EADS Matra Systèmes & Information" },
  { titulo: "Influencia del satélite en el diagrama de radiación de una antena de banda X", periodo: "2000 – 2001", financiador: "RYMSA" },
  { titulo: "Programa avanzado de cálculo de sección radar con materiales absorbentes y cavidades", periodo: "1999 – 2000", financiador: "INTA" },
  { titulo: "Impacto de la Estación Espacial Internacional en las antenas del radiómetro SPORT", periodo: "1999", financiador: "Agencia Espacial Europea (ESA) y Alenia" }
];

// ---------- Publicaciones ---------- (p: true = primera autora)
const articulos = [
  { anio: 2026, portal: "documentos/6acafb51cb900cde08bbeff5", titulo: "Aircraft Classification Using Convolutional Neural Networks on RCS Data and ISAR Images", autores: "D. Paramés, A. del Barrio, D. Cabornero, I. González, L. Lozano, F. Cátedra", revista: "IEEE Transactions on Aerospace and Electronic Systems", detalle: "62, 17871-17886", doi: "10.1109/TAES.2026.3733936" },
  { anio: 2025, portal: "documentos/67ea2f5ff444465cb430d1f6", titulo: "Application of Relational Databases to the Acceleration of Ray Tracing in High Frequency Asymptotic Techniques", autores: "D. Cabornero, L. Lozano, I. González, Á. Somolinos, F. Cátedra", revista: "IEEE Open Journal of Antennas and Propagation", detalle: "6(3), 810-820", doi: "10.1109/OJAP.2025.3549922" },
  { anio: 2021, portal: "documentos/61579405d3e35f5001a2711f", titulo: "Full-Wave Computation of Monostatic RCS Using Ray-Tracing and Adaptive Macro-Basis Functions", autores: "C. Delgado, E. García, L. Lozano, F. Cátedra", revista: "IEEE Transactions on Antennas and Propagation", detalle: "69(6), 3381-3388", doi: "10.1109/TAP.2020.3037664" },
  { anio: 2020, portal: "documentos/61578feed3e35f5001a23ceb", titulo: "Comparison between Specialized Quadrature Rules for Method of Moments with NURBS Modelling Applied to Periodic Multilayer Structures", autores: "R. Florencio, Á. Somolinos, I. González, F. Cátedra, L. Lozano", revista: "Electronics", detalle: "9(12), 2043", doi: "10.3390/electronics9122043" },
  { anio: 2020, portal: "documentos/61579405d3e35f5001a27122", titulo: "EM Modelling of Monostatic RCS for Different Complex Targets in the Near-Field Range: Experimental Evaluation for Traffic Applications", autores: "P. Sánchez-Olivares, L. Lozano, Á. Somolinos, F. Cátedra", revista: "Electronics", detalle: "9(11), 1890", doi: "10.3390/electronics9111890" },
  { anio: 2020, portal: "documentos/61579405d3e35f5001a27128", titulo: "Efficient Technique for the Analysis of Electromagnetic Problems Involving Antenna Trajectories in Complex Scenarios", autores: "C. Delgado, E. García, L. Lozano, F. Cátedra", revista: "IEEE Antennas and Wireless Propagation Letters", detalle: "19(3), 413-417", doi: "10.1109/LAWP.2020.2969989" },
  { anio: 2020, portal: "documentos/61579405d3e35f5001a27125", titulo: "Efficient Computation of the Reduced Matrix of MLFMA-CBFM for Electrically Large Blocks", autores: "E. García, L. Lozano, C. Delgado, F. Cátedra", revista: "IET Microwaves, Antennas & Propagation", detalle: "14(6), 539-546", doi: "10.1049/iet-map.2019.0814" },
  { anio: 2019, portal: "documentos/61579406d3e35f5001a2712b", titulo: "Efficient Strategy for Parallelisation of Multilevel Fast Multipole Algorithm Using CUDA", autores: "E. García, C. Delgado, L. Lozano, F. Cátedra", revista: "IET Microwaves, Antennas & Propagation", detalle: "13(10), 1554-1563", doi: "10.1049/iet-map.2018.5568" },
  { anio: 2017, p: true, portal: "documentos/61578ff0d3e35f5001a23d09", titulo: "Efficient Combination of Acceleration Techniques Applied to High Frequency Methods for Solving Radiation and Scattering Problems", autores: "L. Lozano, M. J. Algar, E. García, I. González, F. Cátedra", revista: "Computer Physics Communications", detalle: "221, 28-41", doi: "10.1016/j.cpc.2017.07.014" },
  { anio: 2017, portal: "documentos/61578ff0d3e35f5001a23d0c", titulo: "An Efficient Hybrid Technique in RCS Predictions of Complex Targets at High Frequencies", autores: "M. J. Algar, L. Lozano, J. Moreno, I. González, F. Cátedra", revista: "Journal of Computational Physics", detalle: "345, 345-357", doi: "10.1016/j.jcp.2017.05.035" },
  { anio: 2014, portal: "documentos/61578ff2d3e35f5001a23d27", titulo: "A Hybrid Technique Based on the Combination of Multilevel Fast Multipole Algorithm and the Geometrical Theory of Diffraction", autores: "M. J. Algar, J. Moreno, I. González, L. Lozano, F. Cátedra", revista: "International Journal of Antennas and Propagation", detalle: "2014, 972584", doi: "10.1155/2014/972584" },
  { anio: 2013, portal: "documentos/61567c5ef4a2be562344d250", titulo: "Analysis of Wireless Propagation Using a Novel 3D Ray Tracing Acceleration Technique", autores: "A. Escobar, L. Lozano, H. Cadavid, F. Cátedra", revista: "Ingeniería y Competitividad", detalle: "15(2), 45-55" },
  { anio: 2013, portal: "documentos/614e79fa68c341284de7cc45", titulo: "Application of Asymptotic and Rigorous Techniques for the Characterization of Interferences Caused by a Wind Turbine in Its Neighborhood", autores: "M. J. Algar, L. Lozano, J. Moreno, I. González, F. Cátedra", revista: "International Journal of Antennas and Propagation", detalle: "2013, 173286", doi: "10.1155/2013/173286" },
  { anio: 2013, portal: "documentos/614e7a2868c341284de7cfd7", titulo: "A Study of the Efficiency of the Parallelization of a High Frequency Electromagnetic Approach for the Computation of Radiation and Scattering Considering Multiple Bounces", autores: "E. García, L. Lozano, M. J. Algar, F. Cátedra", revista: "Computer Physics Communications", detalle: "184(1), 45-50", doi: "10.1016/j.cpc.2012.08.007" },
  { anio: 2013, portal: "documentos/614e79fb68c341284de7cc48", titulo: "Analysis of Arbitrary Reflector Antennas Applying the Geometrical Theory of Diffraction Together with the Master Points Technique", autores: "M. J. Algar, J. R. Almagro, J. Moreno, L. Lozano, F. Cátedra", revista: "International Journal of Antennas and Propagation", detalle: "2013, 415069", doi: "10.1155/2013/415069" },
  { anio: 2011, portal: "documentos/614e793868c341284de7bdc6", titulo: "Analysis of the Parameters of an Approach that Combines the Characteristic Basis Function Method and the Multilevel Fast Multipole", autores: "E. García, C. Delgado, L. Lozano, F. Cátedra", revista: "IET Microwaves, Antennas & Propagation", detalle: "5(4), 419-425", doi: "10.1049/iet-map.2010.0404" },
  { anio: 2011, portal: "documentos/614e793f68c341284de7be4e", titulo: "Performance Comparison between Rigorous and Asymptotic Techniques Applied to the Analysis of Wind Turbines", autores: "A. Tayebi, J. Gómez, I. González, L. Lozano, M. J. Algar, E. García, I. Etayo, F. Cátedra", revista: "Applied Computational Electromagnetics Society Journal", detalle: "26(2), 115-122" },
  { anio: 2011, portal: "documentos/614e78ff68c341284de7b932", titulo: "An Efficient Hybrid Scheme Combining the Characteristic Basis Function Method and the Multilevel Fast Multipole Algorithm for Solving Bistatic RCS and Radiation Problems", autores: "E. García, C. Delgado, L. Lozano, I. González, F. Cátedra", revista: "Progress In Electromagnetics Research B", detalle: "34, 327-343", doi: "10.2528/PIERB11062204" },
  { anio: 2011, p: true, titulo: "Herramientas software en el mundo del electromagnetismo computacional (editorial)", autores: "L. Lozano", revista: "TecnoLógicas", detalle: "27, 7", doi: "10.22430/22565337.1" },
  { anio: 2010, portal: "documentos/614e78d868c341284de7b5e5", titulo: "Efficient Techniques for Accelerating the Ray-Tracing for Computing the Multiple Bounces Scattering of Complex Bodies Modeled by Flat Facets", autores: "F. Cátedra, L. Lozano, I. González, E. García, M. J. Algar", revista: "Applied Computational Electromagnetics Society Journal", detalle: "25(5), 395-409" },
  { anio: 2008, titulo: "Application of GTD for Location Systems", autores: "F. Cátedra, J. M. Gómez, L. Lozano, I. González", revista: "Radio Science", detalle: "43(6)", doi: "10.1029/2007RS003788" },
  { anio: 2006, portal: "documentos/5da7020e2999527d16bb9b01", titulo: "Application of Matrix Pencil to Obtain the Current Modes on Electrically Large Bodies", autores: "F. Cátedra, F. Rivas, C. Delgado, J. M. Gómez, L. Lozano", revista: "IEEE Transactions on Antennas and Propagation", detalle: "54(8), 2429-2436", doi: "10.1109/TAP.2006.879214" },
  { anio: 2006, portal: "documentos/614e778c68c341284de79961", titulo: "A New Iterative Method to Compute the Higher Order Contributions to the Scattered Field by Complex Structures", autores: "F. Sáez de Adana, Ó. Gutiérrez, L. Lozano, F. Cátedra", revista: "Applied Computational Electromagnetics Society Journal", detalle: "21, 115-126" }
];
const libros = [
  { anio: 2010, titulo: "Practical Applications of Asymptotic Techniques in Electromagnetics", autores: "F. Sáez de Adana, Ó. Gutiérrez, I. González, F. Cátedra, L. Lozano", revista: "Artech House", detalle: "libro, ISBN 978-1-60807-063-3" },
  { anio: 2010, p: true, titulo: "Calculation of the Radiation Pattern of On-Board Antennas Placed over Complex Structures Using Physical Optics Including the Contribution of the Shadowed Areas", autores: "L. Lozano, F. Sáez de Adana, F. Cátedra", revista: "New Trends in Electrical Engineering, Automatic Control, Computing and Communication Sciences", detalle: "Logos Verlag, 289-302 (capítulo)" },
  { anio: 2009, portal: "documentos/6a37b4d242e7be5794172172", titulo: "Ray Tracing Acceleration Techniques", autores: "F. Cátedra, I. González, F. Sáez de Adana, Ó. Gutiérrez, L. Lozano", revista: "Wiley Encyclopedia of Computer Science and Engineering", detalle: "Wiley (capítulo)", doi: "10.1002/9780470050118.ecse687" }
];
const preprints = [
  { anio: 2026, titulo: "Automated Generation of RCS and ISAR Datasets for Macro and Micro Scale Aircraft Recognition", autores: "D. Paramés, D. Cabornero, I. González, L. Lozano, F. Cátedra", revista: "TechRxiv", detalle: "preprint", doi: "10.36227/techrxiv.177162479.97136700/v1" }
];
const congresos = [
  { anio: 2026, portal: "documentos/6a6f4d45379ceeb080c1c800", titulo: "Accuracy and Performance Gains for the RL-GO in Simcenter Feko", autores: "R. Marchand, U. Jakobus, L. Lozano, A. G. Aguilar", revista: "ACES Symposium 2026", detalle: "Tesalónica" },
  { anio: 2026, portal: "documentos/6aa6bcc327083f8ef02168e8", titulo: "Acceleration of Physical Optics Integral with Relational Databases", autores: "D. Cabornero, D. Paramés, I. González, L. Lozano, F. Cátedra", revista: "EuCAP 2026", detalle: "Dublín", doi: "10.23919/EuCAP68105.2026.11612668" },
  { anio: 2026, portal: "documentos/6aa6bcc427083f8ef02168f2", titulo: "Convolutional Neural Network-Based DOA Estimation for Multiple Incident Signals in Noisy Environments", autores: "Ó. Gutiérrez-Blanco, D. Cabornero, L. Lozano", revista: "EuCAP 2026", detalle: "Dublín", doi: "10.23919/EuCAP68105.2026.11612103" },
  { anio: 2025, portal: "documentos/688e54d906a0c57814c5eada", titulo: "Latest Enhancements and Features in Altair Feko", autores: "J. van Tonder, M. Schoeman, R. Marchand, D. le Roux, U. Jakobus, C. Maeurer, L. Lozano, A. G. Aguilar", revista: "ACES Symposium 2025", detalle: "Orlando", doi: "10.23919/ACES66556.2025.11052503" },
  { anio: 2024, portal: "documentos/66e69adc13bd982b7f8c03f9", titulo: "Acceleration Techniques in Ray-Tracing Using Relational Databases", autores: "D. Cabornero, L. Lozano, I. González, Á. Somolinos, F. Cátedra", revista: "IEEE INC-USNC-URSI Radio Science Meeting 2024", detalle: "Florencia", doi: "10.23919/INC-USNC-URSI61303.2024.10632234" },
  { anio: 2023, portal: "documentos/6ab63baf619872f2357c32b8", titulo: "Overview of Ray Tracing Techniques in High Frequency Applications", autores: "D. Cabornero, L. Lozano, I. González, Á. Somolinos, F. Cátedra", revista: "XV Iberian Meeting on Computational Electromagnetics (EIEC 2023)", detalle: "Cádiz" },
  { anio: 2023, portal: "documentos/6486018fa219857f1d78b873", titulo: "Latest Features in Altair Feko 2022", autores: "J. van Tonder, R. Marchand, D. le Roux, U. Jakobus, M. Helwig, I. Zhabitskiy, F. Cátedra, L. Lozano, M. Vogel", revista: "ACES Symposium 2023", detalle: "Monterey", doi: "10.23919/ACES57841.2023.10114763" },
  { anio: 2022, portal: "documentos/630aa13a1d67d450646aefc6", titulo: "A Novel Faceted UTD Solver in Altair Feko for Antenna Placement Applications", autores: "A. G. Aguilar, L. Lozano, R. G. Marchand, U. Jakobus", revista: "URSI AT-AP-RASC 2022", detalle: "", doi: "10.23919/AT-AP-RASC54737.2022.9814306" },
  { anio: 2019, p: true, titulo: "Técnica híbrida para un análisis eficiente y preciso del canal V2X en escenarios de tráfico urbano", autores: "L. Lozano, Á. Somolinos, I. González, F. Cátedra", revista: "XXXIV Simposium Nacional de la URSI", detalle: "Sevilla" },
  { anio: 2019, portal: "documentos/61579406d3e35f5001a2712e", titulo: "Analysis Technique for Radiation Problems with Multiple Sources Combining Ray-Tracing and Macro-Basis Functions", autores: "C. Delgado, E. García, L. Lozano, F. Cátedra, Á. Somolinos", revista: "EuCAP 2019", detalle: "Cracovia", url: "https://ieeexplore.ieee.org/document/8739944" },
  { anio: 2019, portal: "documentos/61578ff0d3e35f5001a23cfd", titulo: "An Efficient Approach for Electromagnetic Analysis of Radomes Antennas Using Characteristic Basis Function Method", autores: "E. García, C. Delgado, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2019", detalle: "Cracovia", url: "https://ieeexplore.ieee.org/document/8739965" },
  { anio: 2018, portal: "documentos/61578ff0d3e35f5001a23d03", titulo: "Hybrid Technique for Efficient and Accurate Analysis of the V2X Channel in Urban Traffic Scenarios", autores: "J.-L. García, Á. Somolinos, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2018", detalle: "Londres", doi: "10.1049/cp.2018.1093" },
  { anio: 2018, portal: "documentos/61578ff0d3e35f5001a23d06", titulo: "Computer Tool for Simulating Frequency Modulated-Continuous Wave Radar Systems in Urban Traffic Scenes", autores: "Á. Somolinos, J.-L. García, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2018", detalle: "Londres", doi: "10.1049/cp.2018.0544" },
  { anio: 2016, titulo: "Método híbrido para el análisis de sistemas anticolisión en aplicaciones de vehículos", autores: "M. J. Algar, L. Lozano, A. González, F. Cátedra", revista: "XXXI Simposium Nacional de la URSI", detalle: "Madrid" },
  { anio: 2013, portal: "documentos/614e79bd68c341284de7c7d3", titulo: "Analysis and Design of Antenna Radomes", autores: "J. Moreno, L. Lozano, F. Cátedra, I. González", revista: "IEEE COMCAS 2013", detalle: "Tel Aviv" },
  { anio: 2013, titulo: "Accurate Analysis of Radomes", autores: "F. Cátedra, E. García, L. Lozano, J. Moreno, Á. Somolinos, M. J. Algar", revista: "AMTA 35th Annual Meeting & Symposium", detalle: "Columbus" },
  { anio: 2013, portal: "documentos/614e79bc68c341284de7c7b8", titulo: "Latest Advances in NewFasant Suite", autores: "J. Gómez, A. Tayebi, M. Fernández, I. González, L. Lozano, F. Cátedra", revista: "IEEE APS-URSI 2013", detalle: "Orlando", doi: "10.1109/APS.2013.6711824" },
  { anio: 2013, portal: "documentos/614e7a1c68c341284de7cee2", titulo: "Characterization of the Radio Propagation Channel in a Real Scenario", autores: "M. J. Algar, I. González, L. Lozano, F. Cátedra", revista: "PAAMS 2013 Workshops, Communications in Computer and Information Science", detalle: "Salamanca, 365, 129-138", doi: "10.1007/978-3-642-38061-7_13" },
  { anio: 2013, portal: "documentos/614e7a1c68c341284de7cee5", titulo: "Dynamic Propagation Analysis in Urban Environments", autores: "M. J. Algar, I. González, L. Lozano, M. Fernández, G. Caballero, F. Cátedra", revista: "PAAMS 2013 Workshops, Communications in Computer and Information Science", detalle: "Salamanca, 365, 139-148", doi: "10.1007/978-3-642-38061-7_14" },
  { anio: 2013, titulo: "Conversion of Open Objects to Volumes to Be Analyzed with MoM-CFIE", autores: "J. Moreno, I. González, L. Lozano, F. Cátedra", revista: "EuCAP 2013", detalle: "Gotemburgo" },
  { anio: 2013, portal: "documentos/614e79d968c341284de7c9d1", titulo: "New Modules and Features Introduced in NewFasant", autores: "J. Moreno, G. Caballero, C. Delgado, E. García, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2013", detalle: "Gotemburgo" },
  { anio: 2013, titulo: "Novel Technique for Speeding the Analysis of Electrically Large Electromagnetics Problems", autores: "E. García, C. Delgado, J. Moreno, I. González, M. Fernández, L. Lozano, F. Cátedra", revista: "EuCAP 2013", detalle: "Gotemburgo" },
  { anio: 2012, p: true, portal: "documentos/614e798368c341284de7c3a9", titulo: "Electromagnetic Simulation for Aeronautical Satellite Communications Channel Model", autores: "L. Lozano, M. J. Algar, I. González, Á. Somolinos, F. Cátedra, R. Prieto-Cerdeira", revista: "EuCAP 2012", detalle: "Praga" },
  { anio: 2012, p: true, portal: "documentos/614e795968c341284de7c038", titulo: "Efficient RCS Analysis of Complex Targets on Infinite Ground Plane", autores: "L. Lozano, I. González, M. J. Algar, F. Cátedra", revista: "IEEE APS-URSI 2012", detalle: "Chicago" },
  { anio: 2012, portal: "documentos/654a08ff7a01426598e310cd", titulo: "Useful Techniques Included in NEWFASANT Tool for Electromagnetic Analysis and Design", autores: "F. Cátedra, E. García, C. Delgado, L. Lozano, I. González, M. J. Algar, Á. Somolinos, D. Moreno", revista: "IEEE APS-URSI 2012", detalle: "Chicago" },
  { anio: 2012, p: true, portal: "documentos/614e797268c341284de7c244", titulo: "Efficient Computer Tool for the Analysis and Design of Antenna Radome System Using a Hybrid PO-MoM Method", autores: "L. Lozano, I. González, M. J. Algar, J. R. Almagro, F. Cátedra", revista: "ANTEM 2012", detalle: "Toulouse" },
  { anio: 2012, titulo: "Efficient Technique for Speeding-up the CBFM-MLFMA Approach for Large Electromagnetic Problems", autores: "E. García, M. J. Algar, L. Lozano, F. Cátedra", revista: "ACES 2012", detalle: "Columbus" },
  { anio: 2011, titulo: "Herramienta para el análisis de efecto Doppler en aerogeneradores", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "XXVI Simposium Nacional de la URSI", detalle: "Leganés" },
  { anio: 2011, titulo: "NewFasant: desarrollo e implementación de una interfaz de usuario avanzada para problemas electromagnéticos", autores: "Á. Somolinos, D. Moreno, L. Lozano, I. González, F. Cátedra", revista: "XXVI Simposium Nacional de la URSI", detalle: "Leganés" },
  { anio: 2011, portal: "documentos/614e790c68c341284de7ba55", titulo: "Pre-processing and Meshing Optimization for Electromagnetic Tools", autores: "J. Moreno, L. Lozano, M. J. Algar, I. González, F. Cátedra", revista: "IEEE APS-URSI 2011", detalle: "Spokane" },
  { anio: 2011, portal: "documentos/614e792868c341284de7bc69", titulo: "Computer Tool for the Analysis of the Doppler Spectrum in the Scattered Field by Wind Turbines", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2011", detalle: "Roma" },
  { anio: 2010, titulo: "A New Mesh Generator for the Antenna and Scattering Analysis Using Computer Tools", autores: "F. Cátedra, J. Moreno, M. J. Algar, L. Lozano, I. González", revista: "32nd ESA Antenna Workshop", detalle: "Noordwijk" },
  { anio: 2010, p: true, portal: "documentos/614e78b168c341284de7b2a6", titulo: "FASANT: A Versatile Tool to Analyze Radio Localization System at Indoor or Outdoor Environments", autores: "L. Lozano, M. J. Algar, I. González, F. Cátedra", revista: "DCAI 2010, Advances in Intelligent and Soft Computing", detalle: "79, 259-266", doi: "10.1007/978-3-642-14883-5_34" },
  { anio: 2010, portal: "documentos/614e78b868c341284de7b357", titulo: "A New Ray-Tracing Acceleration Technique for Radio Propagation", autores: "A. Escobar, L. Lozano, H. Cadavid, F. Cátedra", revista: "IEEE APS-URSI 2010", detalle: "Toronto", doi: "10.1109/APS.2010.5561144" },
  { anio: 2010, portal: "documentos/614e78b968c341284de7b35d", titulo: "Acceleration Algorithm Based on Master Point Technique to Compute the Radiation Pattern of Reflector Structures", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "IEEE APS-URSI 2010", detalle: "Toronto" },
  { anio: 2010, titulo: "New Algorithms in FASANT and MONURBS Computer Tools", autores: "I. González, C. Delgado, E. García, L. Lozano, M. J. Algar, A. Tayebi, J. Gómez, J. Moreno, J. R. Almagro, F. Cátedra", revista: "VII Encuentro Ibérico de Electromagnetismo Computacional", detalle: "" },
  { anio: 2010, portal: "documentos/614e78c868c341284de7b49e", titulo: "Analysis of the Scattering Field of Wind Turbine Using Rigorous and Asymptotic Techniques", autores: "I. González, L. Lozano, J. Gómez, A. Tayebi, I. Etayo, F. Cátedra", revista: "EuCAP 2010", detalle: "Barcelona" },
  { anio: 2010, portal: "documentos/614e78c868c341284de7b4a4", titulo: "New Algorithm to Speed-up the Analysis of Large Antennas and Antenna Interaction with Structures", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2010", detalle: "Barcelona" },
  { anio: 2010, titulo: "Improvements Algorithms to Compute the Radar Cross Section of Electrically Large Complex Targets Considering n-Bounces", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "PIERS 2010", detalle: "Xi'an" },
  { anio: 2009, titulo: "Nuevo algoritmo para analizar sistemas compuestos por múltiples reflectores alimentados por arrays de sondas", autores: "M. J. Algar, L. Lozano, C. Delgado, F. Cátedra", revista: "XXIV Simposium Nacional de la URSI", detalle: "Santander" },
  { anio: 2009, p: true, portal: "documentos/614e785c68c341284de7abf0", titulo: "New Algorithm to Speed-up the Computation of the Radiation Pattern of Antennas on Board Complex Structures", autores: "L. Lozano, M. J. Algar, I. González, F. Cátedra", revista: "IEEE APS-URSI 2009", detalle: "Charleston" },
  { anio: 2009, titulo: "A Master Point Strategy Combined with an Interpolation Method to Speed-up the Computation of the Radiation Pattern of Antennas on Board Complex Structures", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "31st ESA Antenna Workshop", detalle: "Noordwijk" },
  { anio: 2009, portal: "documentos/614e786568c341284de7ac8b", titulo: "An Efficient Approach to Compute the RCS of Complex Targets Considering Multiple Bounces", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2009", detalle: "Berlín" },
  { anio: 2009, portal: "documentos/614e786568c341284de7ac88", titulo: "FASANT: A Versatile Tool to Analyze Antennas and Propagation in Complex Environments", autores: "M. J. Algar, L. Lozano, I. González, F. Cátedra", revista: "EuCAP 2009", detalle: "Berlín" },
  { anio: 2008, p: true, portal: "documentos/614e780a68c341284de7a494", titulo: "Contribution of the Illuminated and Shadowed Areas in the Radiation Pattern of On-Board Antennas", autores: "L. Lozano, F. Sáez de Adana, F. Cátedra", revista: "CCE 2008", detalle: "Ciudad de México", doi: "10.1109/ICEEE.2008.4723394" },
  { anio: 2008, titulo: "Deterministic Channel Modelling for Localization", autores: "F. Cátedra, J. M. Gómez, S. Cejudo, L. Lozano, I. González", revista: "MADRINET'08 Workshop", detalle: "Salamanca" },
  { anio: 2008, titulo: "Nueva herramienta software para el cálculo de la RCS de blancos complejos considerando N-efectos", autores: "M. J. Algar, M. Blanco, L. Lozano, I. González, F. Cátedra", revista: "XXIII Simposium Nacional de la URSI", detalle: "Madrid" },
  { anio: 2008, titulo: "Nuevo algoritmo para el cálculo del diagrama de radiación de antenas embarcadas sobre cuerpos complejos considerando N-interacciones", autores: "M. J. Algar, L. Lozano, I. González, S. Cejudo, F. Cátedra", revista: "XXIII Simposium Nacional de la URSI", detalle: "Madrid" },
  { anio: 2008, portal: "documentos/614e781168c341284de7a54e", titulo: "Computer Code for the Efficient Calculation of the RCS of Complex Target Considering Multiple Bounces", autores: "M. J. Algar, L. Lozano, M. Blanco, F. Cátedra, I. González", revista: "IEEE APS-URSI 2008", detalle: "San Diego" },
  { anio: 2008, portal: "documentos/614e781168c341284de7a551", titulo: "Depth-Limited Search Applied to Compute N-Order Reflections in the Analysis of the RCS in Large and Complex Targets", autores: "M. J. Algar, L. Lozano, M. Blanco, I. González, F. Cátedra", revista: "IEEE APS-URSI 2008", detalle: "San Diego" },
  { anio: 2008, portal: "documentos/614e781168c341284de7a54b", titulo: "Fast Ray-Tracing for Computing n-Bounces between Curved Surfaces", autores: "F. Cátedra, L. Lozano, I. González", revista: "IEEE APS-URSI 2008", detalle: "San Diego" },
  { anio: 2008, portal: "documentos/614e781168c341284de7a53f", titulo: "New Version of FASANT Code", autores: "I. González, L. Lozano, S. Cejudo, F. Sáez de Adana, F. Cátedra", revista: "IEEE APS-URSI 2008", detalle: "San Diego" },
  { anio: 2008, titulo: "New Algorithm for Computing Antenna Iterations with Flat/Curved Surfaces Considering Any Number of Bounces", autores: "F. Cátedra, L. Lozano, I. González, S. Cejudo, C. Delgado", revista: "30th ESA Antenna Workshop", detalle: "Noordwijk" },
  { anio: 2007, p: true, portal: "documentos/614e77b968c341284de79d7d", titulo: "Ray-Tracing for Computing n-Bounces between Flat Surfaces at Indoor/Outdoor Propagation", autores: "L. Lozano, Ó. Gutiérrez, I. González, F. Cátedra", revista: "ICEAA 2007", detalle: "Turín" },
  { anio: 2007, portal: "documentos/614e77b968c341284de79d6b", titulo: "Iterative Method for Computing N-Reflections between Flat Surfaces in the RCS Prediction of Complex Targets", autores: "J. M. Gómez, F. Cátedra, L. Lozano, Ó. Gutiérrez, I. González", revista: "IEEE APS 2007", detalle: "Honolulu" },
  { anio: 2006, p: true, portal: "documentos/614e77a168c341284de79b10", titulo: "Ray-Tracing Acceleration Techniques to Compute Diffraction and Double and Triple Effects in RCS Prediction Methods Based on Physical Optics", autores: "L. Lozano, F. Sáez de Adana, F. Cátedra", revista: "PIERS 2006", detalle: "Tokio" },
  { anio: 2006, portal: "documentos/614e777468c341284de7975c", titulo: "Iterative PO Method Based on Current Modes and Angular Z-Buffer Technique", autores: "C. Delgado, L. Lozano, Ó. Gutiérrez, F. Cátedra", revista: "IEEE APS 2006", detalle: "Albuquerque" },
  { anio: 2006, p: true, portal: "documentos/614e777468c341284de79759", titulo: "Comparison between PO-GO, GO-PO, PO-PO Applied to Calculate the Contribution of the Double Reflection between Flat Patches", autores: "L. Lozano, Ó. Gutiérrez, F. Cátedra", revista: "IEEE APS-URSI 2006", detalle: "Albuquerque" },
  { anio: 2005, titulo: "Método heurístico para la asignación dinámica de canales en sistemas de comunicaciones móviles", autores: "I. González, L. Lozano, C. Delgado, F. J. Bueno, F. Cátedra", revista: "I Congreso Español de Informática", detalle: "Granada" },
  { anio: 2005, p: true, titulo: "Técnicas de aceleración de trazado de rayos aplicadas a métodos de cálculo de RCS basados en PO incluyendo difracción y doble reflexión", autores: "L. Lozano, F. Sáez de Adana, Ó. Gutiérrez, I. González, F. Cátedra", revista: "IV Encuentro Ibérico de Electromagnetismo Computacional", detalle: "Seia" },
  { anio: 2005, titulo: "Design of a Low Diffraction Iris for the Admittance Tunnel", autores: "Z. C. Zhang, L. Lozano, R. E. Diaz", revista: "ICEMI 2005", detalle: "Pekín" },
  { anio: 2005, p: true, portal: "documentos/614e773368c341284de79175", titulo: "Improvements in Ray-Tracing Acceleration Techniques to Compute Diffraction Effect and Doubles and Triples Effects in the RCS Prediction of Complex Targets", autores: "L. Lozano, E. Ortega, F. Sáez de Adana, F. Cátedra", revista: "IEEE APS-URSI 2005", detalle: "Estados Unidos" },
  { anio: 2004, p: true, titulo: "Técnica de aceleración de trazado de rayos para el cálculo de la RCS de blancos complejos", autores: "L. Lozano, M. I. Hernández, I. González, F. Sáez de Adana, F. Cátedra", revista: "XIX Simposium Nacional de la URSI", detalle: "Barcelona" },
  { anio: 2004, p: true, portal: "documentos/614e772568c341284de78ffd", titulo: "Ray-Tracing Acceleration Techniques to Compute RCS of Complex Targets", autores: "L. Lozano, M. I. Hernández, I. González, F. Sáez de Adana, F. Cátedra", revista: "IEEE APS-URSI 2004", detalle: "Monterey" },
  { anio: 2003, p: true, titulo: "Contribución de las zonas iluminadas y de sombra en el diagrama de radiación de antenas embarcadas", autores: "L. Lozano, F. Sáez de Adana, F. Cátedra", revista: "XVIII Simposium Nacional de la URSI", detalle: "A Coruña" },
  { anio: 2002, portal: "documentos/62aab3efce192471495e9c4f", titulo: "Aplicación del método de fase estacionaria para el análisis de radiación debido a dobles iteraciones entre superficies conductoras 3-D", autores: "F. Sáez de Adana, L. Lozano, F. Cátedra", revista: "XVII Simposium Nacional de la URSI", detalle: "Alcalá de Henares" },
  { anio: 2002, portal: "documentos/614e76b768c341284de786aa", titulo: "Application of Stationary Phase Method for the Analysis of Radiation Due to Double Interactions between 3-D Conducting Surfaces", autores: "F. Sáez de Adana, L. Lozano, S. Nieves, F. Cátedra", revista: "IEEE APS-URSI 2002", detalle: "San Antonio" },
  { anio: 2001, titulo: "A Fast Method to Calculate the Radar Cross Section of Cavities", autores: "E. García, F. Sáez de Adana, L. Lozano, I. González, F. Cátedra", revista: "USNC/URSI National Radio Science Meeting 2001", detalle: "Boston" }
];

// ---------- Transferencia ----------
const ebt = {
  nombre: "newFASANT S.L.",
  etiqueta: "Empresa de base tecnológica",
  lema: "De la universidad al simulador comercial",
  texto: [
    "En 2010 fundé newFASANT con otros profesores de mi grupo y la participación de la Universidad de Alcalá, para llevar al mercado el software de simulación electromagnética que habíamos desarrollado investigando. Me ocupé de los módulos Pogcros, ISAR y Doppler.",
    "La empresa firmó 15 contratos internacionales en nueve países. Altair Engineering la compró en diciembre de 2019, y su tecnología forma parte hoy de Feko, en el catálogo de Siemens. Desde entonces seguimos trabajando con ellos mediante contratos de I+D: entre lo transferido están el solver UTD facetado y las mejoras de velocidad del RL-GO."
  ],
  datos: [{ valor: "2010", texto: "fundación" }, { valor: "15", texto: "contratos internacionales" }, { valor: "9", texto: "países" }, { valor: "2019", texto: "adquirida por Altair" }],
  enlaces: [["Anuncio de la compra (Altair, hoy Siemens)", "https://news.siemens.com/en-us/altair-acquires-newfasant-further-expanding-high-frequency-electromagnetics-portfolio/"], ["Noticia en Microwave Journal", "https://www.microwavejournal.com/articles/33298-altair-acquires-newfasant-expanding-high-frequency-em-portfolio"]]
};
const clientesEBT = [
  ["Volvo Car", "Suecia", "Simuladores FASANT y Doppler para radares de automoción; módulo de ultrasonidos", "2013 – 2018"],
  ["Israel Aerospace Industries", "Israel", "Simuladores de sección radar", "2016 – 2017"],
  ["Naval Aeronautical Engineering University", "China", "Cálculo de RCS en ordenadores de altas prestaciones", "2016 – 2017"],
  ["National Defense Academy", "Japón", "Edición académica de la suite newFASANT", "2016"],
  ["Advance System Laboratory", "India", "Módulo de radomos", "2015 – 2019"],
  ["NASA Jet Propulsion Laboratory", "EE. UU.", "Módulo de reflectarrays", "2016"],
  ["Infinite Technologies", "EE. UU.", "Aplicaciones de antenas y radomos", "2017 – 2018"],
  ["Fincantieri", "Italia", "Módulo de infrarrojos", "2017 – 2018"],
  ["Korean Air", "Corea del Sur", "Módulos de RCS, antenas, infrarrojos y chaff", "2017 – 2018"],
  ["Defence Research and Development Canada", "Canadá", "Software electromagnético", "2017 – 2022"],
  ["Central China Normal University", "China", "Suite newFASANT", "2017 – 2018"],
  ["RCI", "India", "Simulación de radomos y antenas en HPC", "2018 – 2021"],
  ["Seoul National University", "Corea del Sur", "Aplicaciones de RCS y suite newFASANT (dos contratos)", "2018 – 2019"]
];
const patente = {
  titulo: "Compact Broad-Band Admittance Tunnel Incorporating Gaussian Beam Antennas",
  numero: "US 7,889,148 B2", concedida: "15 de febrero de 2011",
  inventores: "R. Diaz, J. Peebles, R. LeBaron, Z. Zhang, L. Lozano-Plata",
  titular: "Arizona Board of Regents (Arizona State University)", licencia: "Licenciada a MWI Laboratories",
  url: "https://patents.google.com/patent/US7889148B2/en",
  citas: "Citada por 173 patentes posteriores en Google Patents, la mayoría de AT&T, y también de ASU, CSIRO y Fujitsu"
};

// ---------- Novedades (portada): de la más reciente a la más antigua; conviene dejar 4 o 5 ----------
const novedades = [
  { fecha: "2026", t: "Proyecto SELENE", m: "Solicitado a la Agencia Estatal de Investigación: imagen médica por microondas, con el Hospital General Universitario Gregorio Marañón.", enlace: "investigacion/" },
  { fecha: "2026", t: "Tesis doctoral de David Cabornero", m: "Sobresaliente cum laude, codirigida con Iván González: métodos de alta frecuencia acelerados con bases de datos.", enlace: "liderazgo/" },
  { fecha: "2026", t: "Clasificación de aeronaves con redes neuronales", m: "Artículo en IEEE Transactions on Aerospace and Electronic Systems y dos comunicaciones en EuCAP 2026.", enlace: "publicaciones/" },
  { fecha: "2026", t: "Subdirectora del Departamento", m: "Desde el 10 de mayo de 2026, en el Departamento de Ciencias de la Computación de la Universidad de Alcalá.", enlace: "liderazgo/" },
  { fecha: "2025", t: "Jornada de Divulgación de la Cátedra IA3", m: "Organizada el 31 de octubre de 2025 en la Universidad de Alcalá, con Indra.", enlace: "evaluacion/" }
];

// ---------- Indicadores de impacto (Google Scholar) ----------
// Actualizar a mano: copiar las cifras del perfil de Google Scholar y la fecha de consulta.
const impacto = { fecha: "22 de diciembre de 2026", citas: "628", citasRecientes: "145", desde: "2021", h: "11", i10: "14",
  url: "https://scholar.google.com/citations?user=3CMD69MAAAAJ" };

// ---------- Docencia ----------
const docencia = {
  resumen: "Doy clase en la Universidad de Alcalá desde hace casi veinte años, en ocho titulaciones oficiales de grado y máster, casi todas de Informática.",
  cifras: [["2.951", "horas impartidas", "bloque-horas"], ["8", "titulaciones", "bloque-titulaciones"], ["12", "proyectos de innovación", "bloque-innovacion"], ["3", "quinquenios", "bloque-quinquenios"]],
  // Horas por curso según las hojas de servicios de carácter académico de la UAH.
  // Hasta 2008-09 vienen en créditos LRU (1 crédito = 10 h); en 2009-10, en ECTS (8 h en grado y 7 h en máster, según la propia hoja).
  cursos: [
    ["2006-07", 12, "Técnicas de Optimización de Sistemas (Ingenierías Técnicas en Informática de Gestión y de Sistemas)"],
    ["2007-08", 276, "Agentes Inteligentes e Inteligencia Artificial e Ingeniería del Conocimiento (Ingeniería en Informática); Cálculo Numérico; Metodología de la Programación (Ingenierías Técnicas en Informática)"],
    ["2008-09", 210, "Inteligencia Artificial e Ingeniería del Conocimiento (Ingeniería en Informática); Estadística Computacional; Metodología de la Programación y su laboratorio (Ingenierías Técnicas en Informática)"],
    ["2009-10", 179, "Programación (Grados en Ingeniería Informática y en Sistemas de Información); Diseño de Prácticas y Uso de Software de Simulación para Tecnología (Máster en Formación del Profesorado); Tecnología Web Multimedia (Máster en Ingeniería del Software para la Web)"],
    ["2010-11", 126, "Desarrollo del Software (Grado en Ingeniería de Computadores); Programación (Grado en Sistemas de Información); Diseño de Prácticas…; Tecnología Web Multimedia"],
    ["2011-12", 216, "Desarrollo del Software (Grado en Ingeniería de Computadores); Programación (Grado en Sistemas de Información); Diseño de Prácticas…; Tecnología Web Multimedia"],
    ["2012-13", 220, "Bases de Datos y Programación (Grado en Sistemas de Información); Diseño de Prácticas…; Tecnología Web Multimedia"],
    ["2013-14", 70, "Fundamentos de Programación (Grado en Ingeniería Informática); Diseño de Prácticas…; Tecnologías de Cliente Web"],
    ["2014-15", 146, "Fundamentos de Programación (Grado en Ingeniería de Computadores); Programación (Grados en Ingeniería Informática y en Sistemas de Información); Diseño de Prácticas…; Tecnologías de Cliente Web"],
    ["2015-16", 116, "Programación (Grados en Ingeniería Informática y en Sistemas de Información); Diseño de Prácticas…; Tecnologías de Cliente Web"],
    ["2016-17", 164, "Estructuras de Datos (Grados en Ingeniería de Computadores y en Sistemas de Información); Programación (Grados en Ingeniería Informática y en Sistemas de Información); Tecnologías de Cliente Web"],
    ["2017-18", 179, "Estructuras de Datos (Grados en Ingeniería de Computadores y en Sistemas de Información); Fundamentos de Programación y Programación; Tecnologías de Cliente Web"],
    ["2018-19", 176, "Programación (Grados en Ingeniería Informática y en Sistemas de Información); Diseño de Prácticas…; Tecnologías de Cliente Web"],
    ["2019-20", 176, "Algoritmia y Complejidad (Grado en Ingeniería Informática); Programación (Grado en Sistemas de Información); Diseño de Prácticas…; Tecnologías de Cliente Web"],
    ["2020-21", 132, "Algoritmia y Complejidad (Grado en Ingeniería Informática); Programación (Grado en Sistemas de Información); Diseño de Prácticas…"],
    ["2021-22", 150, "Algoritmia y Complejidad (Grado en Ingeniería Informática); Programación (Grado en Sistemas de Información)"],
    ["2022-23", 160, "Bases de Datos y Desarrollo del Software (Grado en Ingeniería de Computadores); Programación (Grado en Ingeniería Informática y doble grado con ADE)"],
    ["2023-24", 0, "Año sabático"],
    ["2024-25", 243, "Bases de Datos (Grado en Sistemas de Información); Desarrollo del Software (Grado en Ingeniería de Computadores); Algoritmia y Complejidad (doble grado con ADE); Diseño de Prácticas…"]
  ],
  notaHoras: "Antes de 2006-07 y fuera de estas hojas: colaboración docente como becaria (Análisis Matemático y Estadística Computacional, 2005-2007) y el Máster propio en Lenguajes e Ingeniería Web (2009-10, 41 h).",
  titulaciones: [
    { titulo: "Grado en Ingeniería Informática", texto: "Desde 2009-10. También en el doble grado con Administración y Dirección de Empresas." },
    { titulo: "Grado en Ingeniería en Sistemas de Información", texto: "Desde 2009-10." },
    { titulo: "Grado en Ingeniería de Computadores", texto: "Desde 2010-11." },
    { titulo: "Ingeniería en Informática", texto: "2007-2009 (plan extinguido)." },
    { titulo: "Ingeniería Técnica en Informática de Gestión", texto: "2006-2009 (plan extinguido)." },
    { titulo: "Ingeniería Técnica en Informática de Sistemas", texto: "2006-2009 (plan extinguido)." },
    { titulo: "Máster Universitario en Formación del Profesorado", texto: "Especialidad de Tecnología, desde 2009-10." },
    { titulo: "Máster Universitario en Ingeniería del Software para la Web", texto: "2009-2020." }
  ],
  quinquenios: [
    { anio: "2007 – 2012", t: "Primer quinquenio", m: "Del 23 de mayo de 2007 al 18 de septiembre de 2012. Evaluación favorable." },
    { anio: "2012 – 2017", t: "Segundo quinquenio", m: "Del 19 de septiembre de 2012 al 18 de septiembre de 2017. Evaluación favorable." },
    { anio: "2017 – 2022", t: "Tercer quinquenio", m: "Del 19 de septiembre de 2017 al 18 de julio de 2022. Evaluación favorable." }
  ],
  materias: ["Programación", "Bases de Datos", "Desarrollo del Software", "Algoritmia", "Inteligencia Artificial", "Agentes Inteligentes", "Tecnologías Web", "Cálculo Numérico", "Optimización", "Estadística Computacional", "Metodología de la Programación"],
  posgrado: [
    { titulo: "Máster en Formación del Profesorado", texto: "«Diseño de Prácticas y Uso de Software de Simulación para Tecnología», en la especialidad de Tecnología." },
    { titulo: "Máster en Ingeniería del Software para la Web", texto: "Docencia y dirección de trabajos fin de máster." },
    { titulo: "Máster propio en Lenguajes e Ingeniería Web", texto: "Curso 2009-10." }
  ],
  innovacion: [
    ["2026", "Fomento del aprendizaje de lenguajes de programación mediante el desarrollo de una herramienta colaborativa con IA", "EV1762"],
    ["2025", "Integración de inteligencia artificial y aprendizaje basado en proyectos en asignaturas relacionadas con el desarrollo de software", "EV1646"],
    ["2024", "Aplicación de clase invertida y aprendizaje basado en proyectos para el desarrollo de una herramienta colaborativa de gestión de proyectos informáticos", "EV1548"],
    ["2023", "Desarrollo de herramienta para la gestión de rúbricas y evaluación de trabajos incorporando aprendizaje basado en proyectos", "EV1502"],
    ["2022", "Adquisición de competencias genéricas mediante el uso de técnicas de gamificación en las asignaturas de Programación y de Estructura de Datos", "EV1404"],
    ["2022", "Integración de gamificación y aprendizaje basado en proyectos en el desarrollo de una herramienta docente", "EV1353"],
    ["2021", "Diseño y desarrollo de herramientas para la autoevaluación y coevaluación mediante aprendizaje basado en proyectos", "EV1251"],
    ["2020", "Incorporación de estrategias de aprendizaje basado en retos y herramientas de colaboración, seguimiento y gestión de proyectos en asignaturas de grado relacionadas con el desarrollo de software", "EV1173"],
    ["2019", "Uso de wikis para la resolución colaborativa de ejercicios de examen de asignaturas relacionadas con la programación", "EV1094"],
    ["2017", "Diseño de cursos NOOC multidisciplinares para el desarrollo de competencias comunes (segunda edición)", "EV918"],
    ["2016", "Diseño de cursos NOOC multidisciplinares para el desarrollo de competencias comunes", "EV861"],
    ["2013", "Apoyo al aprendizaje del alumno mediante WebEx en el marco del EEES", "EV632"]
  ],
  grupos: [
    { titulo: "Tecnologías de la Información y Nuevas Metodologías en Docencia Universitaria", texto: "Grupo de innovación docente UAH-GI20-165, desde 2020." },
    { titulo: "GIDATECO", texto: "Grupo de innovación docente en telecomunicaciones y computación, UAH-GI13-61, de 2013 a 2020." }
  ],
  formacion: [
    { titulo: "Cursos impartidos", texto: "Python avanzado en acción (curso de verano, 2024), formación para Navantia (2011), INECO (2009) y Tecnológica (2006)." },
    { titulo: "Comunicación en congreso docente", texto: "Cursos NOOC para competencias comunes, en el IX Encuentro de Innovación en Docencia Universitaria (2017)." },
    { titulo: "Formación recibida", texto: "Más de 200 horas de formación docente: plataformas de aula virtual, MOOC, evaluación, DOCENTIA, microcredenciales y orientación al alumnado." }
  ],
  tribunales: [
    { titulo: "Tribunales de fin de estudios", texto: "43 tribunales de trabajo fin de grado y 11 de trabajo fin de máster en la Escuela Politécnica Superior, entre 2016-17 y 2020-21." },
    { titulo: "Acceso a la universidad", texto: "Miembro de los tribunales de la EvAU y la PAU cada año desde 2023." }
  ]
};
// 5 (1.º ESO) + 3 (2.º y 3.º) + 3 (4.º) + 1 (FP) = 12 de Formación del Profesorado; 4 de Ingeniería del Software para la Web
docencia.trabajos = [
  { titulo: "16 trabajos fin de máster", texto: "Doce en el Máster en Formación del Profesorado, sobre la programación didáctica de Tecnología en la ESO y la Formación Profesional, y cuatro en el Máster en Ingeniería del Software para la Web." },
  { titulo: "19 trabajos fin de grado y fin de carrera", texto: "Desde 2004: aceleración del trazado de rayos, guías de onda, aplicaciones web y móviles, ciudades inteligentes, aprendizaje automático, procesamiento de textos biomédicos con Transformers y herramientas para aprender SQL." },
  { titulo: "Tutela de personal investigador en formación", texto: "Un contrato del Programa INVESTIGO de la Comunidad de Madrid (2022-2023) y siete becas de investigación en mis proyectos (2011-2018)." }
];

// ---------- Liderazgo y gestión ----------
const tesis = [
  { anio: "2026", t: "Contribución a la mejora de los métodos de computación electromagnética de alta frecuencia", m: "David Cabornero Pascual · Universidad de Alcalá · Codirigida con Iván González · Sobresaliente cum laude" },
  { anio: "2011", t: "Desarrollo de métodos numéricos para el análisis de antenas montadas sobre estructuras arbitrarias", m: "M.ª Jesús Algar Díaz · Universidad de Alcalá · Codirigida con Manuel Felipe Cátedra · Sobresaliente cum laude" },
  { anio: "En curso", t: "Pedro Martín Calzada", m: "Codirigida con Óscar Gutiérrez" }
];
const cargos = [
  { anio: "2026 –", t: "Subdirectora del Departamento de Ciencias de la Computación", m: "Universidad de Alcalá. Desde el 10 de mayo de 2026. Organización docente y calidad." },
  { anio: "2018 – 2023", t: "Secretaria académica del Departamento de Ciencias de la Computación", m: "Universidad de Alcalá. Del 21 de febrero de 2018 al 27 de marzo de 2023." },
  { anio: "2013 – 2017", t: "Vicesecretaria de la Escuela Politécnica Superior", m: "Universidad de Alcalá. Del 24 de julio de 2013 al 24 de enero de 2017." },
  { anio: "2011 – 2013", t: "Coordinadora de Calidad", m: "Escuela Técnica Superior de Ingeniería Informática y grados de Informática de la Escuela Politécnica Superior." }
];
const coordinacion = [
  { anio: "2017 – 2018", t: "Coordinadora de primer curso del Grado en Ingeniería Informática", m: "Diez asignaturas." },
  { anio: "2008 – 2011", t: "Miembro de la Comisión de Calidad de la ETS de Ingeniería Informática" },
  { anio: "2007 – 2011", t: "Coordinadora de la asignatura Metodología de la Programación" }
];
const representacion = [
  { anio: "2025 –", t: "Comisión Docente del Departamento de Ciencias de la Computación" },
  { anio: "2019 – 2023", t: "Claustro de la Universidad de Alcalá" },
  { anio: "2008 – 2012", t: "Junta de la ETS de Ingeniería Informática" }
];

// ---------- Evaluación y divulgación ----------
const editorial = [
  { anio: "2021 – 2022", t: "Editora invitada de Electronics (MDPI)", m: "Número especial «High-Performance Antenna Design and Applications», con Iván González. Siete artículos publicados.", url: "https://www.mdpi.com/journal/electronics/special_issues/high_performance_antenna", enlace: "Ver el número especial" },
  { anio: "2011 –", t: "Comité Científico de TecnoLógicas", m: "Instituto Tecnológico Metropolitano de Medellín (Colombia)." },
  { anio: "2009 –", t: "Revisora de revistas internacionales", m: "Unas 31 revisiones: IEEE Transactions on Antennas and Propagation, IEEE Antennas and Wireless Propagation Letters, IEEE Antennas and Propagation Magazine, Progress In Electromagnetics Research, ACES Journal, International Journal of Antennas and Propagation y Electronics Letters." }
];
const comitesCongresos = [
  { anio: "2023", t: "Revisora del Simposium Nacional de la URSI", m: "Cáceres." },
  { anio: "2013 – 2018", t: "Comité científico de ATICA", m: "Congreso Internacional sobre Aplicación de Tecnologías de la Información y Comunicaciones Avanzadas." },
  { anio: "2010 – 2012", t: "Comité técnico de programa de EuCAP", m: "European Conference on Antennas and Propagation: Barcelona, Roma y Praga. Además, 33 comunicaciones revisadas entre 2011 y 2014." }
];
const agencias = [
  { anio: "2023 – 2025", t: "Fundación ARAID, Gobierno de Aragón", m: "Evaluadora en tres convocatorias de contratación de investigadores." },
  { anio: "2022", t: "AGAUR, Generalitat de Catalunya", m: "Evaluadora de proyectos de investigación." },
  { anio: "2019 – 2020", t: "ANECA, programa ACREDITA", m: "Vocal académica en los paneles de renovación de la acreditación de títulos universitarios." },
  { anio: "2018 – 2019", t: "Programa DOCENTIA, Universidad de Alcalá", m: "Evaluadora de la actividad docente del profesorado." },
  { anio: "2016 – 2022", t: "ACCUA, antes DEVA (Andalucía)", m: "Vocal académica de la Comisión de Renovación de la Acreditación." },
  { anio: "2011 – 2018", t: "Premios COIT/AEIT", m: "Evaluadora en siete ediciones de los premios a trabajos académicos de Ingeniería de Telecomunicación." },
  { anio: "", t: "Jóvenes Doctores, Comunidad de Madrid y Universidad de Alcalá", m: "Evaluadora de las memorias finales de los proyectos." }
];
const tribunalesTesis = [
  { anio: "2025", t: "M.ª Nuria Gallego, Universidad de Alcalá", m: "Secretaria" },
  { anio: "2019", t: "Álvaro Somolinos, Universidad de Alcalá", m: "Secretaria" },
  { anio: "2013", t: "Borja Errasti, Universidad de Alcalá", m: "Secretaria" },
  { anio: "2013", t: "Javier Moreno Garrido, Universidad de Alcalá", m: "Vocal" },
  { anio: "2009", t: "Adolfo Escobar, Universidad del Valle (Colombia)", m: "Jurado evaluador internacional" }
];
const seleccion = [
  { anio: "2026", t: "Universidad de Cantabria", m: "Vocal de comisión de selección de profesorado." },
  { anio: "2026", t: "Universidad de Alcalá", m: "Secretaria de la comisión de una plaza de Profesor Titular de Universidad." },
  { anio: "2024", t: "Universidad Politécnica de Madrid", m: "Vocal de la comisión de una plaza de Profesor Ayudante Doctor." }
];
const divulgacion = [
  { anio: "2025", t: "Jornada de Divulgación de la Cátedra IA3 (UAH-Indra)", m: "Organizadora. 31 de octubre de 2025, Universidad de Alcalá." },
  { anio: "2024 y 2025", t: "Feria de la Ciencia del IES Las Lagunas, Rivas-Vaciamadrid", m: "Stand con demostraciones de robots LEGO, simulación electromagnética y antenas reales para alumnado de ESO y Bachillerato." },
  { anio: "2020", t: "Xataka", m: "Citada en un reportaje sobre el papel de las matemáticas en los estudios de informática (24 de mayo de 2020)." }
];

module.exports = { persona, lineas, formacion, puestos, estancias, reconocimientos, proyectosIP, proyectosMiembro, contratosIP, contratosMiembro, contratosFormacion, articulos, libros, preprints, congresos, ebt, clientesEBT, patente, impacto, novedades, docencia, tesis, cargos, coordinacion, representacion, editorial, comitesCongresos, agencias, tribunalesTesis, seleccion, divulgacion };
