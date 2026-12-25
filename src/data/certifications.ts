export interface Certification {
  name: string;
  issuer: string;
  /** The issuer's own page or certificate, where there is one to open. */
  url?: string;
}

export interface CertificationGroup {
  title: string;
  items: Certification[];
}

const LINKEDIN = "https://www.linkedin.com/learning/certificates/";
const HACKERRANK = "https://www.hackerrank.com/certificates/";
const FORAGE = "https://www.theforage.com/completion-certificates/";

export const certificationGroups: CertificationGroup[] = [
  {
    title: "Cloud and AI",
    items: [
      { name: "Oracle Cloud Infrastructure AI Foundations Associate", issuer: "Oracle", url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=D9736F27568B9DCF0CD9348125D52972CD4235B2FB7007807A136F901E1CD2C1" },
      { name: "Azure AI Essentials Professional Certificate", issuer: "Microsoft and LinkedIn", url: `${LINKEDIN}06d69d5b104b470fedc5b6c45bbb7fac179a055a9d7c9e7d6cfbf6c6e7b58af4` },
      { name: "Generative AI Professional Certificate", issuer: "Snowflake", url: `${LINKEDIN}86618d304861dc809c0032d5e6929ae2f1ab6816aa755463ebcae1f9dfd2ed2d` },
      { name: "Cloud Practitioner Essentials course", issuer: "AWS", url: "https://skillbuilder.aws/learn/94T2BEN85A/aws-cloud-practitioner-essentials/8D79F3AVR7" },
      { name: "AWS Machine Learning", issuer: "AWS" },
      { name: "Google Cloud AI", issuer: "Google" },
      { name: "Generative AI Foundation Certificate", issuer: "Microsoft" },
      { name: "Generative AI Foundations Certificate", issuer: "upGrad" },
    ],
  },
  {
    title: "Software engineering",
    items: [
      { name: "Software Engineer", issuer: "HackerRank", url: `${HACKERRANK}7c6991d9ae07` },
      { name: "Software Engineer Intern", issuer: "HackerRank", url: `${HACKERRANK}cd822a671276` },
      { name: "Problem Solving (Intermediate)", issuer: "HackerRank", url: `${HACKERRANK}ebdd4035ec3f` },
      { name: "MERN Full-Stack Course", issuer: "AccioJob" },
      { name: "NPTEL Certifications", issuer: "NPTEL" },
    ],
  },
  {
    title: "Job simulations",
    items: [
      { name: "Advanced Software Engineering", issuer: "Walmart USA, on Forage", url: `${FORAGE}prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_ippeEcXucZg6c6PkW_1792133744149_completion_certificate.pdf` },
      { name: "Software Engineering", issuer: "BlackBird, on Forage", url: `${FORAGE}nWHPnWj8YqGJh5kQB/8XSySTLv68WYeFhke_nWHPnWj8YqGJh5kQB_ippeEcXucZg6c6PkW_1792581563410_completion_certificate.pdf` },
      { name: "Technology", issuer: "Deloitte Australia, on Forage", url: `${FORAGE}9PBTqmSxAf6zZTseP/udmxiyHeqYQLkTPvf_9PBTqmSxAf6zZTseP_ippeEcXucZg6c6PkW_1792569668478_completion_certificate.pdf` },
      { name: "Data Analytics", issuer: "Deloitte Australia, on Forage" },
    ],
  },
];
