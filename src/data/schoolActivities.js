export const schoolNewsUrl = "https://escuelaruralpullinque.cl/noticias";
export const schoolPhotoCredit = "Archivo institucional de la Escuela Rural Pullinque";

export const schoolActivities = [
  {
    id: "segunda-feria-solidaria-teleton-2026",
    title: "Segunda Feria Solidaria por la Teletón",
    category: "Comunidad",
    date: "6 de noviembre de 2026",
    note: "La campaña escolar reunió $785.050. En la feria hubo ventas, presentaciones y juegos.",
    question: "¿Cómo se organizó la campaña y cómo se registró la recaudación?",
    photoAlt: "Participantes de una presentación de cueca junto a un cartel de la Teletón en el gimnasio."
  },
  {
    id: "un-zorro-en-el-wenumapu-teatro-2026",
    title: "Teatro: Un zorro en el wenumapu",
    category: "Interculturalidad",
    date: "2 de noviembre de 2026",
    note: "La comunidad escolar asistió a una obra sobre la cosmovisión mapuche en el gimnasio.",
    question: "¿Qué papel tuvieron las máscaras y la música en la puesta en escena?",
    photoAlt: "Dos intérpretes actúan frente al público escolar durante la obra."
  },
  {
    id: "salida-pedagogica-parque-pirinel-2026",
    title: "Salida pedagógica al Parque Pirinel",
    category: "Medio ambiente",
    date: "13 de octubre de 2026",
    note: "2.º y 3.º básico recorrieron el parque y participaron en un taller de insectos.",
    question: "¿Qué observaron los cursos y cómo relacionaron la visita con lo aprendido en clases?",
    photoAlt: "Estudiantes y acompañantes en un mirador del Parque Pirinel, con bosque y cascada al fondo."
  },
  {
    id: "encuentro-comunal-cueca-panguipulli-2026",
    title: "Encuentro Comunal de Cueca",
    category: "Cultura",
    date: "9 de octubre de 2026",
    note: "Dos parejas de estudiantes representaron a Pullinque en el encuentro de Panguipulli.",
    question: "¿Cómo se prepararon las parejas para representar a la escuela?",
    photoAlt: "Dos parejas con vestimenta tradicional en la pista del Encuentro Comunal de Cueca."
  },
  {
    id: "acordeones-bach-concierto-educativo-2026",
    title: "Concierto educativo de Acordeones Bach",
    category: "Cultura",
    date: "9 de septiembre de 2026",
    note: "La escuela recibió a Acordeones Bach. Los estudiantes pudieron escuchar y conocer los instrumentos.",
    question: "¿Qué pudieron observar o preguntar los estudiantes durante el encuentro?",
    photoAlt: "Músicos de Acordeones Bach junto a estudiantes de la escuela."
  },
  {
    id: "english-week-2026",
    title: "English Week en Pullinque",
    category: "Vida escolar",
    date: "28 de agosto de 2026",
    note: "Participaron estudiantes de toda la escuela. La jornada incluyó caracterizaciones y un espacio para English Day.",
    question: "¿En qué momento de la jornada pudieron practicar inglés los cursos?",
    photoAlt: "Estudiantes junto al marco de English Day durante la celebración de English Week."
  },
  {
    id: "biblioteca-amanuta-mencion-honrosa-2026",
    title: "Nuevos libros para la biblioteca",
    category: "Vida escolar",
    date: "24 de agosto de 2026",
    note: "La biblioteca recibió libros después de que la escuela obtuviera una mención honrosa en el concurso Biblioteca Amanuta.",
    question: "¿Qué títulos llegaron y cómo puede acceder a ellos el estudiantado?",
    photoAlt: "Estudiantes muestran los libros recibidos por la biblioteca escolar."
  },
  {
    id: "reforestacion-arboles-nativos-2026",
    title: "Reforestación con árboles nativos",
    category: "Medio ambiente",
    date: "13 de agosto de 2026",
    note: "5.º y 7.º básico plantaron árboles nativos con apoyo de CONAF y Bosque Modelo.",
    question: "¿Qué especies se plantaron y quién se encargará de cuidarlas?",
    photoAlt: "Un estudiante cuida un árbol nativo recién plantado."
  },
  {
    id: "matetun-septimo-octavo-junio-2026",
    title: "Matetún de 7.º y 8.º básico",
    category: "Interculturalidad",
    date: "Junio de 2026",
    note: "7.º y 8.º básico compartieron una instancia de conversación vinculada a prácticas culturales del territorio.",
    question: "¿Cómo describirían el sentido del matetún quienes participaron?",
    photoAlt: "Estudiantes de séptimo y octavo básico comparten un matetún en la sala de clases."
  },
  {
    id: "celebracion-dia-del-estudiante-2026",
    title: "Celebración del Día del Estudiante",
    category: "Vida escolar",
    date: "19 de mayo de 2026",
    note: "Los cursos compartieron actividades recreativas. El Centro de Padres y Apoderados colaboró en la celebración.",
    question: "¿Qué actividades se prepararon y cómo participaron los distintos cursos?",
    photoAlt: "Estudiantes participan en actividades de la celebración del Día del Estudiante."
  }
].map(activity => ({
  ...activity,
  source: `${schoolNewsUrl}/${activity.id}`,
  photo: `/actividades/${activity.id}.jpg`
}));

export const getSchoolActivity = id => schoolActivities.find(activity => activity.id === id);
