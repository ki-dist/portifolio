const projects = [
  {
    title: "Mobile Banking System",
    tech: "Java EE, Spring Boot, ActiveMQ, SQL Server",
    desc: "Multi-bank transactions, fault-tolerant architecture, high reliability."
  },
  {
    title: "Instant Payment System (IPS)",
    tech: "Spring Boot, ActiveMQ, XML Binding",
    desc: "Secure XML communication, interbank integration."
  },
  {
    title: "USSD Banking Platform",
    tech: "Java EE, Keycloak, WildFly",
    desc: "Configurable menus, secure access control."
  },
  {
    title: "Merchant App",
    tech: "Spring Boot, Kafka, Redis, WebSocket, SQL Server",
    desc: "Real-time event streaming, QR-based payments."
  },
  {
    title: "Transport Management System (INSA)",
    tech: "EJB, Java, XHTML, SQL Server",
    desc: "Assignment modules, resource tracking."
  }
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-4 py-20">
      <h3 className="text-3xl font-bold mb-6">Projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((proj, idx) => (
          <div key={idx} className="p-6 bg-gray-100 dark:bg-white-700 rounded-md shadow-md">
            <h4 className="text-xl font-semibold">{proj.title}</h4>
            <p className="text-gray-500 italic">{proj.tech}</p>
            <p className="mt-2 text-gray-700 dark:text-gray-300">{proj.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
