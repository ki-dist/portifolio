const experiences = [
  {
    role: "Software Developer – Dengene Technology Solution",
    period: "April 2025 – Present",
    location: "Addis Ababa",
    desc: "Developed microservices using Spring Boot and gRPC, implemented Hexagonal Architecture."
  },
  {
    role: "Software Developer – Atlas Computer Technology",
    period: "Nov 2022 – May 2025",
    location: "Addis Ababa",
    desc: "Worked on USSD, Mobile Banking, Merchant App, and IPS projects with ActiveMQ, Kafka, Redis, and OAuth2/Keycloak."
  },
  {
    role: "Digital Innovator Trainee – eTech S.C",
    period: "Sept 2022 – Nov 2022",
    location: "Addis Ababa",
    desc: "Trained in full-stack development and digital innovation."
  },
  {
    role: "Software Developer Intern – INSA",
    period: "Sept 2019 – Feb 2020",
    location: "Addis Ababa",
    desc: "Developed Transport Management System modules using Java EE and EJB."
  }
];

export default function Experience() {
  return (
    <section id="experience" className="max-w-5xl mx-auto px-4 py-20">
      <h3 className="text-3xl font-bold mb-6">Professional Experience</h3>
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <div key={idx} className="bg-gray-100 dark:bg-gray-700 p-6 rounded-md shadow-md">
            <h4 className="text-xl font-semibold">{exp.role}</h4>
            <p className="text-gray-500">{exp.period} | {exp.location}</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{exp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
