/**
 * Skills in honest tiers. Deliberately not a logo wall or progress bars.
 * Tiers drafted from the résumé — TODO(Sid): confirm the Core / Strong split.
 */
export interface SkillTier {
  id: string;
  label: string;
  note: string;
  groups: { name: string; items: string[] }[];
}

export const skillTiers: SkillTier[] = [
  {
    id: 'core',
    label: 'Core',
    note: 'Daily, in production',
    groups: [
      { name: 'Languages', items: ['TypeScript', 'Python', 'C# / .NET Core', 'SQL'] },
      { name: 'Front end', items: ['React'] },
      { name: 'Backend & data', items: ['REST APIs', 'Apache Kafka', 'PostgreSQL', 'Event-driven architecture'] },
      { name: 'Security & delivery', items: ['OAuth 2.0 / OIDC', 'Keycloak', 'CI/CD', 'Observability'] },
    ],
  },
  {
    id: 'strong',
    label: 'Strong',
    note: 'Shipped to production before',
    groups: [
      { name: 'Languages', items: ['Java', 'Kotlin', 'JavaScript'] },
      { name: 'Frameworks', items: ['Spring', 'Node.js / Express', 'GraphQL', 'Vue', 'Angular', 'Micro-frontends'] },
      { name: 'Platform', items: ['Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions', 'Azure DevOps', 'AWS', 'Azure', 'GCP'] },
      { name: 'Data', items: ['MS SQL Server', 'MongoDB', 'Redis'] },
    ],
  },
  {
    id: 'learning',
    label: 'Building with now',
    note: 'AI engineering — certified, not yet in production',
    groups: [
      { name: 'AI', items: ['Claude / LLM APIs', 'Tool calling & agents', 'RAG', 'Prompt design', 'LoRA fine-tuning'] },
      { name: 'Languages', items: ['Rust'] },
    ],
  },
];
