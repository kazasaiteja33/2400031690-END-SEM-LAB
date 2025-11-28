// pages/department-info.js
// Next.js (Pages Router) - Static Generation using getStaticProps()

export async function getStaticProps() {
  // Static data for KL University Departments
  const departments = [
    {
      name: "Computer Science and Engineering",
      hod: "Dr. S. Raghavendra",
      description:
        "The CSE department focuses on cutting-edge technologies including AI, ML, Data Science, IoT, and Cloud Computing.",
    },
    {
      name: "Electronics and Communication Engineering",
      hod: "Dr. P. Srinivas",
      description:
        "The ECE department provides strong foundations in communication systems, VLSI, embedded systems, and signal processing.",
    },
    {
      name: "Mechanical Engineering",
      hod: "Dr. K. Prasad",
      description:
        "The ME department offers advanced labs and projects in robotics, thermal engineering, manufacturing, and automation.",
    },
    {
      name: "Civil Engineering",
      hod: "Dr. B. Anil Kumar",
      description:
        "The Civil Engineering department focuses on construction management, structural engineering, and environmental studies.",
    },
  ];

  return {
    props: { departments }, // passed to the component at build time
  };
}

export default function DepartmentInfoPage({ departments }) {
  return (
    <main className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        KL University - Department Information
      </h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2">
        {departments.map((dept, index) => (
          <div
            key={index}
            className="border p-4 rounded-xl shadow-md bg-white hover:shadow-lg transition"
          >
            <h2 className="text-xl font-semibold mb-2">{dept.name}</h2>
            <p className="text-gray-600 mb-1">
              <strong>Head of Department:</strong> {dept.hod}
            </p>
            <p className="text-gray-700">{dept.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}