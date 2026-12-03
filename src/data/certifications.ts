import type { CertificationSource, FeaturedCertificationSource } from "@/types/common";

export const featuredCert: FeaturedCertificationSource = {
  tag: { es: "Diplomados · MinTic", en: "Diploma programs · MinTic" },
  name: { es: "Desarrollo Web & Aplicaciones", en: "Web & App Development" },
  issuer: "MinTic · Universidad de Antioquia · 2022",
  year: "2022",
  pills: ["Python", "Java", "Web Dev", "Apps"],
  diplomas: [
    { name: { es: "Fundamentos de Programación en Python", en: "Python Programming Fundamentals" } },
    { name: { es: "Programación en Lenguaje Java", en: "Java Programming" } },
    { name: { es: "Desarrollo de Software", en: "Software Development" } },
    { name: { es: "Desarrollo de Aplicaciones Web", en: "Web Application Development" } },
  ],
};

export const listCerts: CertificationSource[] = [
  {
    name: "Scrum Foundation Professional",
    issuer: "CertiProf",
    year: "2020",
    badge: { es: "Certificado", en: "Certified" },
    color: "0,255,200",
    iconKey: "scrum",
  },
  {
    name: { es: "Gerencia de Proyectos PMI", en: "PMI Project Management" },
    issuer: "Los Libertadores",
    year: "2021",
    badge: { es: "Certificado", en: "Certified" },
    color: "0,120,212",
    iconKey: "pmi",
  },
  {
    name: { es: "Programador Junior", en: "Junior Programmer" },
    issuer: "Empodera Tech · Platzi",
    year: "2019",
    badge: { es: "Completado", en: "Completed" },
    color: "98,203,49",
    iconKey: "platzi",
  },
];
