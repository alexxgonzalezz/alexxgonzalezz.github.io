// Contenido de «Sobre mí». `process` es una secuencia y se muestra numerada.

export const about = {
  paragraphs: [
    {
      es: 'Soy graduado en Ingeniería y Sistemas de Datos por la Universidad Politécnica de Madrid. Me interesa la parte menos visible de los datos: cómo llegan, cómo se transforman y cómo se garantiza que lo que se consulta es correcto.',
      en: 'I graduated in Data Systems Engineering from the Universidad Politécnica de Madrid. I am drawn to the less visible side of data: how it arrives, how it is transformed and how to make sure what gets queried is correct.',
    },
    {
      es: 'Trabajo con orden: primero entender, después diseñar y solo entonces construir. Documento lo que hago para que otra persona, o yo mismo dentro de seis meses, pueda entenderlo y mantenerlo.',
      en: 'I work in order: understand first, then design, and only then build. I document what I do so that someone else, or me six months from now, can understand and maintain it.',
    },
    {
      es: 'Sigo aprendiendo de forma continua. Ahora mismo, Business Intelligence con Power BI.',
      en: 'I keep learning all the time. Right now, business intelligence with Power BI.',
    },
  ],
  process: [
    {
      title: { es: 'Entender el dato', en: 'Understand the data' },
      detail: {
        es: 'De dónde viene, qué significa y qué preguntas tiene que responder.',
        en: 'Where it comes from, what it means and which questions it has to answer.',
      },
    },
    {
      title: { es: 'Modelarlo', en: 'Model it' },
      detail: {
        es: 'Esquemas y estructuras pensados para cómo se va a consultar.',
        en: 'Schemas and structures designed around how it will be queried.',
      },
    },
    {
      title: { es: 'Construir el pipeline', en: 'Build the pipeline' },
      detail: {
        es: 'Procesos reproducibles, versionados y automatizados.',
        en: 'Reproducible, versioned and automated processes.',
      },
    },
    {
      title: { es: 'Validar y documentar', en: 'Validate and document' },
      detail: {
        es: 'Comprobar que los resultados son correctos y dejar escrito cómo se obtienen.',
        en: 'Check that the results are correct and write down how they are produced.',
      },
    },
  ],
}
