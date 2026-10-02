import { useState } from "react";
import { Link } from "react-router-dom";

interface Material {
  title: string;
  type: string;
  content: string;
  pdfUrl?: string;
}

interface Subject {
  name: string;
  icon: string;
  description: string;
  materials: Material[];
}

const subjects: Subject[] = [
  {
    name: "Data Structures",
    icon: "📘",
    description: "Notes and resources for Data Structures and Algorithms.",
    materials: [
      {
  title: "Arrays and Strings",
  type: "PDF",
  content:
    "Study material covering arrays, strings, traversal, searching, and common operations.",
  pdfUrl: "/study-materials/Data_Structures.pdf",
},
      {
        title: "Linked Lists",
        type: "Notes",
        content:
          "A linked list is a linear data structure where each node contains data and a reference to the next node.",
      },
      {
        title: "Stacks and Queues",
        type: "Notes",
        content:
          "A stack follows the LIFO principle, while a queue follows the FIFO principle. Both are commonly used in programming and algorithms.",
      },
      {
        title: "Trees and Graphs",
        type: "Notes",
        content:
          "Trees represent hierarchical relationships, while graphs represent relationships between connected nodes.",
      },
    ],
  },

  {
    name: "Python Programming",
    icon: "💻",
    description: "Python programming notes and practice resources.",
    materials: [
      {
        title: "Python Basics",
        type: "PDF",
        content:
          "Python programming study material.",
        pdfUrl: "/study-materials/Python_Basics_Study_Material.pdf",
      },
      {
        title: "Functions and Modules",
        type: "Notes",
        content:
          "Functions are reusable blocks of code. Modules allow Python programs to organize and reuse related functionality.",
      },
      {
        title: "Object-Oriented Programming",
        type: "Notes",
        content:
          "Object-oriented programming uses classes and objects to organize code around data and behavior.",
      },
      {
        title: "Python Practice Problems",
        type: "Practice",
        content:
          "Practice problems include string manipulation, lists, dictionaries, loops, functions, and basic algorithms.",
      },
    ],
  },

  {
    name: "Artificial Intelligence",
    icon: "🤖",
    description: "AI concepts and learning resources.",
    materials: [
      {
  title: "Introduction to AI",
  type: "PDF",
  content:
    "Study material covering artificial intelligence, machine learning, neural networks, and AI applications.",
  pdfUrl: "/study-materials/Artificial_Intelligence.pdf",
},
      {
        title: "Machine Learning Basics",
        type: "Notes",
        content:
          "Machine learning enables computers to learn patterns from data and make predictions or decisions.",
      },
      {
        title: "Neural Networks",
        type: "Notes",
        content:
          "Neural networks are computational models inspired by the structure of biological neural networks.",
      },
      {
        title: "AI Applications",
        type: "Notes",
        content:
          "AI is used in recommendation systems, computer vision, natural language processing, robotics, and many other areas.",
      },
    ],
  },

  {
    name: "Cloud Computing",
    icon: "☁️",
    description: "Cloud computing notes and study resources.",
    materials: [
      {
  title: "Introduction to Cloud Computing",
  type: "PDF",
  content:
    "Study material covering cloud computing, service models, deployment models, and cloud security.",
  pdfUrl: "/study-materials/Cloud_Computing.pdf",
},
      {
        title: "Cloud Service Models",
        type: "Notes",
        content:
          "The major cloud service models are Infrastructure as a Service, Platform as a Service, and Software as a Service.",
      },
      {
        title: "AWS Fundamentals",
        type: "Notes",
        content:
          "AWS provides cloud services including computing, storage, databases, networking, and serverless technologies.",
      },
      {
        title: "Cloud Security",
        type: "Notes",
        content:
          "Cloud security focuses on protecting data, applications, identities, and infrastructure hosted in cloud environments.",
      },
    ],
  },
];

function StudyMaterials() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(
    null
  );

  const [selectedMaterial, setSelectedMaterial] =
    useState<Material | null>(null);

  const handleViewMaterials = (subjectName: string) => {
    setSelectedSubject(
      selectedSubject === subjectName ? null : subjectName
    );

    setSelectedMaterial(null);
  };

  const handleOpenMaterial = (material: Material) => {
    setSelectedMaterial(material);
  };

  return (
    <div className="study-materials-page">
      <header>
        <Link to="/student/dashboard">← Back to Dashboard</Link>

        <h1>Study Materials</h1>

        <p>Access your learning resources in one place.</p>
      </header>

      <main>
        <div className="materials-grid">
          {subjects.map((subject) => (
            <div className="material-card" key={subject.name}>
              <h2>
                {subject.icon} {subject.name}
              </h2>

              <p>{subject.description}</p>

              <button
                onClick={() => handleViewMaterials(subject.name)}
              >
                {selectedSubject === subject.name
                  ? "Hide Materials"
                  : "View Materials"}
              </button>

              {selectedSubject === subject.name && (
                <div className="resource-list">
                  <h3>Available Resources</h3>

                  {subject.materials.map((material) => (
                    <div
                      className="resource-item"
                      key={material.title}
                    >
                      <div>
                        <strong>{material.title}</strong>
                        <span>{material.type}</span>
                      </div>

                      <button
                        onClick={() => handleOpenMaterial(material)}
                      >
                        Open
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {selectedMaterial && (
          <section className="resource-viewer">
            <h2>📖 {selectedMaterial.title}</h2>

            <p className="resource-type">
              {selectedMaterial.type}
            </p>

            {selectedMaterial.pdfUrl ? (
              <div>
                <iframe
                  src={selectedMaterial.pdfUrl}
                  title={selectedMaterial.title}
                  width="100%"
                  height="600px"
                />

                <div style={{ marginTop: "15px" }}>
                  <a
                    href={selectedMaterial.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📄 Open PDF in New Tab
                  </a>

                  {" | "}

                  <a
                    href={selectedMaterial.pdfUrl}
                    download
                  >
                    ⬇️ Download PDF
                  </a>
                </div>
              </div>
            ) : (
              <p>{selectedMaterial.content}</p>
            )}

            <button
              onClick={() => setSelectedMaterial(null)}
              style={{ marginTop: "20px" }}
            >
              Close Resource
            </button>
          </section>
        )}
      </main>
    </div>
  );
}

export default StudyMaterials;