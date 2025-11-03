const skills = [
  {
    category: "Languages",
    items: ["Java", "Java EE", "JavaScript"],
  },
  {
    category: "Frameworks",
    items: ["Spring Boot", "Reactive Spring Boot", "EJB"],
  },
  {
    category: "Architectures",
    items: ["Microservices", "Hexagonal Architecture", "Domain-Driven Design (DDD)"],
  },
  {
    category: "APIs & Communication",
    items: ["REST", "SOAP", "gRPC", "WebSockets"],
  },
  {
    category: "Messaging",
    items: ["ActiveMQ", "Apache Kafka", "Redis Streams"],
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "SQL Server"],
  },
  {
    category: "Auth & Security",
    items: ["Keycloak", "OAuth2"],
  },
  {
    category: "Tools & DevOps",
    items: ["IntelliJ IDEA", "VS Code", "GitLab", "Azure DevOps", "WildFly"],
  },
  {
    category: "Methodologies",
    items: ["Event-Driven Systems", "Clean Code", "Test-Driven Development (TDD)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-5xl mx-auto px-4 py-20">
      <h3 className="text-3xl font-bold mb-6">Technical Skills</h3>
      <div className="grid md:grid-cols-3 gap-6">
        {skills.map((skill, idx) => (
          <div key={idx} className="bg-gray-100 dark:bg-gray-700 p-6 rounded-md shadow-md">
            <h4 className="text-xl font-semibold mb-3">{skill.category}</h4>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300">
              {skill.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
