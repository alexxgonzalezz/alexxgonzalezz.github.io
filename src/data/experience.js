// Experiencia profesional, de la más reciente a la más antigua.
//
// `logo` apunta a src/components/ui/TechIcon/icons.js; sin él se muestran las iniciales.

export const experiences = [
  {
    id: 'telefonica-tech-talentum',
    role: { es: 'Beca Talentum (Cloud)', en: 'Talentum internship (Cloud)' },
    company: 'Telefónica Tech',
    logo: 'telefonica',
    period: { es: 'Feb 2026 – Actualidad', en: 'Feb 2026 – Present' },
    summary: {
      es: 'Colaboración técnica en el área Cloud orientada a la integración de servicios, automatización de procesos y gobierno de identidades.',
      en: 'Technical work in the Cloud area, focused on service integration, process automation and identity governance.',
    },
    highlights: [
      {
        label: { es: 'Automatización', en: 'Automation' },
        text: {
          es: 'Desarrollo de scripts para validación de datos y pruebas de concepto.',
          en: 'Writing scripts for data validation and proofs of concept.',
        },
      },
      {
        label: { es: 'APIs y viabilidad técnica', en: 'APIs and technical feasibility' },
        text: {
          es: 'Validación de endpoints en Postman y traducción de requerimientos de negocio a especificaciones técnicas para el equipo de desarrollo.',
          en: 'Validating endpoints in Postman and turning business requirements into technical specifications for the development team.',
        },
      },
      {
        label: { es: 'Gestión de identidades (IAM)', en: 'Identity and access management (IAM)' },
        text: {
          es: 'Control de accesos con Microsoft Entra ID y gestión del ciclo de vida de usuarios en entornos CSP.',
          en: 'Access control with Microsoft Entra ID and user lifecycle management in CSP environments.',
        },
      },
      {
        label: { es: 'Gobernanza operativa', en: 'Operational governance' },
        text: {
          es: 'Monitorización de suscripciones y licencias cloud y elaboración de documentación técnica.',
          en: 'Monitoring cloud subscriptions and licences, and writing technical documentation.',
        },
      },
    ],
    tech: ['Cloud Computing', 'Microsoft 365', 'Microsoft Entra ID', 'Postman', 'Jira'],
  },
]
