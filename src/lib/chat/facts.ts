import { skillCategories } from "@/data/skills";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { getExperiences, getFeaturedCert, getListCerts, getTerminalLines } from "@/lib/content";
import { getProjects } from "@/lib/projects";
import { techNames } from "@/lib/tech-names";
import type { Project } from "@/types/project";

/*
 * Hechos calculados desde los datos para el contexto del chat. Los modelos
 * cuentan mal: "¿en cuantos proyectos uso Next.js?" o "¿en cuantas empresas
 * trabajo?" se responden con estas cifras, no con el conteo del modelo.
 * Las etiquetas van en ingles (instrucciones internas, no texto de interfaz);
 * los nombres y textos, en el idioma de la pagina.
 */

/** "React.js" y "react", o "AWS EC2" y "aws", son la misma tecnologia. */
const normalize = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

interface TechFact {
  name: string;
  projects: string[];
  skillCategory?: string;
}

function getTechFacts(projects: Project[]): TechFact[] {
  const facts = new Map<string, TechFact>();
  const entry = (name: string) => {
    const key = normalize(name);
    const fact = facts.get(key) ?? { name, projects: [] };
    facts.set(key, fact);
    return fact;
  };

  for (const project of projects) {
    for (const key of project.techKeys) entry(techNames[key] ?? key).projects.push(project.title);
  }
  for (const category of skillCategories) {
    for (const skill of category.skills) entry(skill.name).skillCategory = category.name;
  }

  return [...facts.values()].sort(
    (a, b) => b.projects.length - a.projects.length || a.name.localeCompare(b.name),
  );
}

const bullet = (text: string) => `- ${text}`;

export function getChatFacts(locale: Locale): string {
  const t = getDictionary(locale);
  const projects = getProjects(locale);
  const experiences = getExperiences(locale, t.experience);
  const siteStats = getTerminalLines(locale)
    .filter((line) => line.type === "out")
    .map((line) => `"${[line.highlight, line.text].filter(Boolean).join(" ")}"`);

  const companies = experiences.map((exp) => {
    const own = projects.filter((p) => exp.projectIds?.includes(p.id)).map((p) => p.title);
    const badges = exp.badges.map((b) => b.label).join(", ");
    const role = `${exp.company}: ${exp.role}, ${exp.period.start} – ${exp.period.end}, ${exp.sector}`;
    const tags = badges ? ` (${badges})` : "";
    const work = own.length > 0 ? `published projects: ${own.join(", ")}` : "no published projects";
    return bullet(`${role}${tags}; ${work}`);
  });

  const techs = getTechFacts(projects).map((tech) => {
    // Cuenta los stacks declarados; una practica (p. ej. Atomic Design) puede
    // aparecer en el texto de un caso sin estar en su stack.
    const used =
      tech.projects.length > 0
        ? `in the stack of ${tech.projects.length} published project(s) (${tech.projects.join(", ")})`
        : "not in the stack list of any published project (check the project texts)";
    const skill = tech.skillCategory ? `; listed in Skills > ${tech.skillCategory}` : "";
    return `  - ${tech.name}: ${used}${skill}`;
  });

  const featured = getFeaturedCert(locale);
  const certs = getListCerts(locale);
  const credentials = [
    `${featured.name} (${featured.issuer}): ${featured.diplomas.length} diploma programs (${featured.diplomas
      .map((d) => d.name)
      .join(", ")})`,
    ...certs.map((c) => `${c.name} (${c.issuer}, ${c.year})`),
  ];

  return [
    bullet(`Site stats as shown on the page (quote them, do not recalculate): ${siteStats.join("; ")}`),
    bullet(
      `Published projects in this portfolio: ${projects.length} (${projects
        .map((p) => p.title)
        .join(", ")}). They are a sample of her work, as the site stats above say.`,
    ),
    bullet(`Companies she has worked for: ${experiences.length}`),
    ...companies.map((line) => `  ${line}`),
    bullet("Technologies and skills (published projects whose stack lists each one, and its Skills category):"),
    ...techs,
    bullet(`Credentials: ${credentials.length} entries`),
    ...credentials.map((line) => `  - ${line}`),
  ].join("\n");
}
