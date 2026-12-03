const projects = [
  {
    title: "Sistema de gestión y visualización de información de la Unidad de Simulación",
    category: "Business Intelligence",
    image: "assets/images/power apps.png",
    summary: "Registro, seguimiento y análisis de las actividades de simulación académica de la UPCH.",
    context: "Proyecto de mejora tecnológica de los procesos de gestión de información de la Unidad de Simulación de la UPCH, desarrollado durante mis prácticas preprofesionales.",
    challenge: "La información de simulaciones, facultades, cursos, docentes, asesores, salas y actividades proviene de distintos registros y fuentes, lo que dificulta su seguimiento y consulta.",
    objective: "Organizar y facilitar el registro, seguimiento, consulta y análisis de la información de las actividades de simulación académica.",
    solution: "La solución usa listas de SharePoint como fuentes de datos, formularios digitales para registrar información y Power BI para visualizar indicadores que apoyen la toma de decisiones.",
    contribution: "Análisis de requerimientos, organización de datos, desarrollo y mejora de herramientas, diseño de formularios y planteamiento de dashboards.",
    architecture: [
      "SharePoint · fuentes de datos",
      "Power Query · transformación",
      "Modelo de datos",
      "DAX e indicadores",
      "Power BI · dashboard",
      "Usuarios"
    ],
    learning: "Aprendí a convertir requerimientos de usuarios en un modelo de datos ordenado y en indicadores fáciles de interpretar.",
    technologies: ["Power Apps", "SharePoint", "Power BI", "Power Query", "Modelado de datos", "DAX"]
  },
  {
    title: "Clasificación de imágenes para la detección de retinopatías diabéticas",
    category: "Machine Learning",
    image: "assets/images/machine.png",
    summary: "Visión computacional con redes neuronales convolucionales para clasificar imágenes de retina.",
    context: "Proyecto de visión computacional que aplica Machine Learning al apoyo del diagnóstico médico.",
    challenge: "La detección temprana de complicaciones visuales por diabetes requiere herramientas que ayuden a identificar signos de retinopatía en imágenes de retina.",
    objective: "Entrenar modelos que distingan imágenes de retina sin signos de la enfermedad de aquellas con retinopatía diabética en distintos niveles.",
    solution: "Con un dataset de Kaggle se entrenaron modelos de clasificación basados en redes neuronales convolucionales (CNN), para explorar el potencial del Deep Learning como apoyo al diagnóstico médico.",
    learning: "Conecté conocimientos de Machine Learning con la medicina y vi cómo el Deep Learning puede apoyar la detección temprana.",
    technologies: ["Python", "TensorFlow", "CNN", "Kaggle"]
  },
  {
    title: "AIRVIBE: sistema integrado de monitoreo de calidad del aire",
    category: "IoT",
    image: "assets/images/airvibe.png",
    summary: "Prototipo que mide la calidad del aire en tiempo real y emite alertas.",
    context: "Proyecto del curso Proyectos de Ingeniería Informática I, alineado con el Objetivo de Desarrollo Sostenible 13: acción por el clima.",
    challenge: "Los ciudadanos y las autoridades locales necesitan información clara sobre la contaminación para tomar decisiones que mejoren el entorno.",
    objective: "Brindar datos ambientales claros y apoyar la toma de decisiones frente a niveles altos de contaminación.",
    solution: "El prototipo mide monóxido de carbono, material particulado PM10 y PM2.5 y nivel de ruido. Los datos se consultan en una interfaz web y el sistema emite alertas cuando los niveles son altos.",
    technologies: ["Arduino", "IoT", "Web", "ODS 13"]
  },
  {
    title: "Sistema multi-agente de ajedrez con aprendizaje por refuerzo profundo",
    category: "Deep Learning",
    image: "assets/images/multiagente.jpg",
    summary: "Agentes que aprenden a jugar ajedrez con Proximal Policy Optimization (PPO).",
    context: "Proyecto de inteligencia artificial centrado en el aprendizaje por refuerzo profundo.",
    challenge: "Entrenar agentes capaces de mejorar su desempeño de forma autónoma en un entorno con reglas complejas como el ajedrez.",
    objective: "Crear un entorno de ajedrez y aplicar PPO para entrenar agentes que aprendan por refuerzo.",
    solution: "Se implementaron dos enfoques. En Double Agent, dos agentes con redes neuronales independientes compiten y mejoran sus estrategias. En Single Agent, un agente aprende con ambos colores y optimiza los recursos computacionales.",
    technologies: ["Python", "PyTorch", "PPO", "Reinforcement Learning"]
  },
  {
    title: "Sistema inteligente para la detección de fugas de agua con TinyML",
    category: "TinyML",
    image: "assets/images/ambienttech.jpg",
    summary: "Detección temprana de fugas de agua con Machine Learning en hardware embebido.",
    context: "Proyecto del curso Fundamentos de Diseño, alineado con el Objetivo de Desarrollo Sostenible 6: agua limpia y saneamiento.",
    challenge: "La escasez hídrica en el Perú exige identificar fugas de forma temprana para cuidar los recursos hídricos.",
    objective: "Desarrollar un sistema que identifique fugas de agua y contribuya a optimizar el uso del agua.",
    solution: "Se usó Edge Impulse para entrenar y desplegar modelos de Machine Learning en hardware embebido, lo que permite detectar fugas de manera temprana.",
    technologies: ["TinyML", "Edge Impulse", "IoT", "ODS 6"]
  },
  {
    title: "Chatbot de orientación académica con OpenAI",
    category: "Procesamiento de lenguaje natural",
    image: "assets/images/Chatbot.png",
    summary: "Chatbot de orientación para estudiantes de Ingeniería Informática, disponible en Telegram.",
    context: "Proyecto del curso Procesamiento de Lenguaje Natural.",
    challenge: "Los estudiantes de Ingeniería Informática necesitan orientación para elegir su especialidad.",
    objective: "Desarrollar una herramienta conversacional que facilite el acceso a información y orientación sobre la carrera.",
    solution: "Se diseñó una base de datos con experiencia y recomendaciones de profesores y se integró la API de OpenAI para generar respuestas personalizadas. El chatbot se conectó a Telegram para usarlo desde el teléfono. El objetivo inicial era vincularlo con WhatsApp, pero los permisos de Meta no lo permitieron.",
    learning: "Aprendí a integrar una API de lenguaje con una base de conocimiento y a adaptar la solución cuando una plataforma impone restricciones.",
    technologies: ["OpenAI", "NLP", "Telegram", "Python"]
  }
];

const projectGrid = document.querySelector("#project-grid");
const projectDialog = document.querySelector("#project-dialog");
const dialogContent = document.querySelector("#dialog-content");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const themeToggle = document.querySelector("#theme-toggle");
const documentDialog = document.querySelector("#document-dialog");
const documentDialogTitle = document.querySelector("#document-dialog-title");
const documentDialogClose = document.querySelector("#document-dialog-close");
const documentPreview = document.querySelector("#document-preview");

function createElement(tagName, className, text) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function appendProjectTags(container, technologies) {
  const list = createElement("div", "project-tech");
  technologies.forEach((technology) => {
    list.append(createElement("span", "", technology));
  });
  container.append(list);
}

function renderProjectCard(project) {
  const card = createElement("button", "project-card");
  card.type = "button";
  card.setAttribute("aria-label", `Ver caso de estudio: ${project.title}`);

  const image = createElement("img");
  image.src = project.image;
  image.alt = `Imagen del proyecto ${project.title}`;
  image.loading = "lazy";
  card.append(image);

  const body = createElement("div", "project-card-body");
  body.append(createElement("span", "project-category", project.category));
  body.append(createElement("h3", "", project.title));
  body.append(createElement("p", "project-summary", project.summary));
  appendProjectTags(body, project.technologies);
  body.append(createElement("span", "project-open", "Ver caso de estudio  ↗"));
  card.append(body);
  card.addEventListener("click", () => openProject(project));
  return card;
}

function createDetail(heading, text, className = "") {
  if (!text) return null;
  const section = createElement("section", `dialog-section ${className}`.trim());
  section.append(createElement("h3", "", heading));
  section.append(createElement("p", "", text));
  return section;
}

function openProject(project) {
  dialogContent.replaceChildren();

  const topline = createElement("div", "dialog-topline");
  const headingGroup = createElement("div");
  headingGroup.append(createElement("p", "project-category", project.category));
  headingGroup.append(createElement("h2", "dialog-title", project.title));
  const closeButton = createElement("button", "dialog-close", "×");
  closeButton.type = "button";
  closeButton.setAttribute("aria-label", "Cerrar caso de estudio");
  closeButton.addEventListener("click", () => projectDialog.close());
  topline.append(headingGroup, closeButton);
  dialogContent.append(topline);

  const hero = createElement("section", "dialog-hero");
  const image = createElement("img", "dialog-project-image");
  image.src = project.image;
  image.alt = `Imagen del proyecto ${project.title}`;
  const heroCopy = createElement("div", "dialog-hero-copy");
  heroCopy.append(createElement("p", "dialog-overline", "Resumen del proyecto"));
  heroCopy.append(createElement("p", "dialog-lead", project.summary));
  hero.append(image, heroCopy);
  dialogContent.append(hero);

  const sections = [
    createDetail("Contexto", project.context),
    createDetail("Desafío", project.challenge),
    createDetail("Objetivo", project.objective),
    createDetail("Solución", project.solution, "dialog-section-featured"),
    createDetail("Mi participación", project.contribution),
    createDetail("Aprendizajes", project.learning)
  ].filter(Boolean);

  if (project.architecture) {
    const section = createElement("section", "dialog-section dialog-flow-section");
    section.append(createElement("h3", "", "Flujo de información"));
    const flow = createElement("ol", "dialog-flow");
    project.architecture.forEach((step) => flow.append(createElement("li", "", step)));
    section.append(flow);
    sections.push(section);
  }

  const technologySection = createElement("section", "dialog-section dialog-tech-section");
  technologySection.append(createElement("h3", "", "Tecnologías"));
  appendProjectTags(technologySection, project.technologies);
  sections.push(technologySection);

  const details = createElement("div", "dialog-details");
  const columns = [
    createElement("div", "dialog-column"),
    createElement("div", "dialog-column")
  ];
  const columnHeights = [0, 0];
  const separateTechnologyColumn = project.architecture || project.category === "Machine Learning";

  sections.forEach((section, index) => {
    section.style.order = String(index);
    const columnIndex = separateTechnologyColumn && section.classList.contains("dialog-tech-section")
      ? 1
      : index === sections.length - 1
        ? 0
        : columnHeights[0] <= columnHeights[1] ? 0 : 1;
    columns[columnIndex].append(section);
    columnHeights[columnIndex] += section.textContent.length;
  });

  details.append(...columns);
  dialogContent.append(details);

  projectDialog.showModal();
  closeButton.focus();
}

projects.forEach((project) => projectGrid.append(renderProjectCard(project)));

function getSavedTheme() {
  try {
    return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
  } catch (error) {
    console.warn("Could not read the saved color theme.", error);
    return "dark";
  }
}

function setTheme(theme) {
  const isLight = theme === "light";
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isLight));
  const nextThemeLabel = isLight ? "Cambiar al modo oscuro" : "Cambiar al modo claro";
  themeToggle.setAttribute("aria-label", nextThemeLabel);
  themeToggle.title = nextThemeLabel;
  themeToggle.querySelector(".theme-toggle-label").textContent = nextThemeLabel;
  document.querySelector('meta[name="theme-color"]').content = isLight ? "#f5f3fa" : "#0b1220";
}

setTheme(getSavedTheme());

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
  setTheme(nextTheme);

  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch (error) {
    console.warn("Could not save the color theme preference.", error);
  }
});

projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

document.querySelectorAll(".document-open[data-document-url]").forEach((button) => {
  const certificateCard = button.closest(".certificate-card");
  if (certificateCard) {
    const preview = createElement("div", "certificate-preview");
    const previewImage = createElement("img", "certificate-preview-image");
    previewImage.src = button.dataset.documentUrl
      .replace(/^assets\/documents\//, "assets/images/certificates/")
      .replace(/\.pdf$/i, ".png");
    previewImage.alt = `Certificado de ${button.dataset.documentTitle}`;
    previewImage.loading = "lazy";
    preview.append(previewImage);
    certificateCard.prepend(preview);
  }

  button.addEventListener("click", () => {
    const { documentUrl, documentTitle } = button.dataset;
    documentDialogTitle.textContent = documentTitle;
    documentPreview.src = documentUrl;
    documentDialog.showModal();
    documentDialogClose.focus();
  });
});

documentDialogClose.addEventListener("click", () => documentDialog.close());

documentDialog.addEventListener("click", (event) => {
  if (event.target === documentDialog) documentDialog.close();
});

documentDialog.addEventListener("close", () => {
  documentPreview.src = "about:blank";
});

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  siteNav.classList.toggle("is-open", !isExpanded);
});

siteNav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});
