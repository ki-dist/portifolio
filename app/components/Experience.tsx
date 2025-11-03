interface Project {
  title: string;
  description: string;
  techStack: string;
  highlights: string[];
}

const projects: Project[] = [
  {
    title: "Mobile Banking System",
    description: "Secure backend enabling multi-bank mobile transactions, balance checks, and interbank transfers.",
    techStack: "Java EE, Spring Boot, ActiveMQ, SQL Server",
    highlights: ["Multi-payment integration", "Fault-tolerant architecture", "High transaction reliability"]
  },
  {
    title: "Instant Payment System (IPS)",
    description: "Real-time interbank payment platform facilitating fast transactions through ETSwitch.",
    techStack: "Spring Boot, ActiveMQ, XML Binding",
    highlights: ["Secure XML communication", "Interbank integration", "Transaction validation via domain logic"]
  },
  {
    title: "USSD Banking Platform",
    description: "Provides USSD-based access to essential banking functions for customers across multiple banks.",
    techStack: "Java EE, Keycloak, WildFly",
    highlights: ["Configurable menus", "Secure access control", "Seamless API integration"]
  },
  {
    title: "Merchant App",
    description: "Real-time merchant payment and notification system utilizing QR codes and distributed messaging.",
    techStack: "Spring Boot, Apache Kafka, Redis, WebSocket, SQL Server",
    highlights: ["Real-time event streaming", "QR-based payments", "Agent management modules"]
  },
  {
    title: "Transport Management System (INSA)",
    description: "Streamlines employee transport scheduling and resource allocation.",
    techStack: "EJB, Java, XHTML, CSS, SQL Server",
    highlights: ["Assignment module", "Resource tracking", "Efficient backend integration"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-5xl mx-auto px-4 py-20 bg-white dark:bg-gray-900">
      <h3 className="text-3xl font-bold mb-10 text-gray-900 dark:text-gray-100">Highlighted Projects</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, idx) => (
          <div key={idx} className="bg-gray-100 dark:bg-gray-700 p-6 rounded-md shadow-md hover:shadow-lg transition">
            <h4 className="text-xl font-semibold mb-2 text-gray-800 dark:text-gray-200">{project.title}</h4>
            <p className="text-gray-700 dark:text-gray-300 mb-2">{project.description}</p>
            <p className="text-gray-500 italic mb-2">Tech Stack: {project.techStack}</p>
            <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 space-y-1">
              {project.highlights.map((highlight, i) => <li key={i}>{highlight}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
