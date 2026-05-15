import { Suspense } from "react";
import { users, projects } from "@/lib/store";

async function UsersSection() {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return (
    <section style={{ marginBottom: "2rem" }}>
      <h2>Users ({users.length})</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} — {user.email}
          </li>
        ))}
      </ul>
    </section>
  );
}

async function ProjectsSection() {
  await new Promise((resolve) => setTimeout(resolve, 1000));

  return (
    <section>
      <h2>Projects ({projects.length})</h2>
      {projects.map((project) => (
        <div key={project.id} style={{ borderBottom: "1px solid #e2e8f0", padding: "0.75rem 0" }}>
          <strong>{project.title}</strong>
          <span style={{ marginLeft: "0.5rem", color: "#718096" }}>[{project.status}]</span>
          <p style={{ color: "#4a5568", fontSize: "0.875rem" }}>{project.description}</p>
        </div>
      ))}
    </section>
  );
}

export default function DashboardPage() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<p>Loading users...</p>}>
        <UsersSection />
      </Suspense>
      <Suspense fallback={<p>Loading projects...</p>}>
        <ProjectsSection />
      </Suspense>
    </div>
  );
}
