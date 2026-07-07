import { Suspense } from "react";

export const dynamic = "force-dynamic";

interface User {
  id: string;
  name: string;
  email: string;
}

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
}

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

// Server Component that fetches data from /api/users
async function UsersSection() {
  // Add an artificial delay to demonstrate Suspense streaming skeleton
  await new Promise((resolve) => setTimeout(resolve, 1000));

  try {
    const res = await fetch(`${BASE_URL}/api/users`, {
      cache: "no-store",
      headers: {
        // Pass a mock token to satisfy any API authentication middleware constraints
        Authorization: "Bearer mock-token",
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch users: HTTP ${res.status}`);
    }

    const users: User[] = await res.json();

    return (
      <section style={{ padding: "1.5rem", backgroundColor: "#ffffff", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", color: "#1e293b", marginBottom: "1rem" }}>Users ({users.length})</h2>
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {users.map((user) => (
            <li key={user.id} style={{ padding: "0.5rem 0", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontWeight: "500" }}>{user.name}</span>
              <span style={{ color: "#64748b", fontSize: "0.875rem" }}>{user.email}</span>
            </li>
          ))}
        </ul>
      </section>
    );
  } catch (error) {
    return (
      <section style={{ padding: "1.5rem", backgroundColor: "#fff5f5", borderRadius: "10px", border: "1px solid #feb2b2" }}>
        <h2 style={{ fontSize: "1.25rem", color: "#c53030", marginBottom: "0.5rem" }}>Users</h2>
        <p style={{ color: "#9b2c2c", fontSize: "0.875rem", margin: 0 }}>Unable to load users data at this moment.</p>
      </section>
    );
  }
}

// Server Component that fetches data from /api/projects
async function ProjectsSection() {
  // Add a slightly longer artificial delay
  await new Promise((resolve) => setTimeout(resolve, 1800));

  try {
    const res = await fetch(`${BASE_URL}/api/projects`, {
      cache: "no-store",
      headers: {
        Authorization: "Bearer mock-token",
      },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch projects: HTTP ${res.status}`);
    }

    const projects: Project[] = await res.json();

    return (
      <section style={{ padding: "1.5rem", backgroundColor: "#ffffff", borderRadius: "10px", border: "1px solid #e2e8f0" }}>
        <h2 style={{ fontSize: "1.25rem", color: "#1e293b", marginBottom: "1rem" }}>Projects ({projects.length})</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {projects.map((project) => (
            <div key={project.id} style={{ padding: "0.75rem", backgroundColor: "#f8fafc", borderRadius: "6px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <span style={{ fontWeight: "600", color: "#334155", display: "block" }}>{project.title}</span>
                {project.description && (
                  <span style={{ color: "#64748b", fontSize: "0.75rem" }}>{project.description}</span>
                )}
              </div>
              <span style={{ 
                fontSize: "0.75rem", 
                fontWeight: "bold",
                padding: "0.25rem 0.5rem", 
                borderRadius: "4px",
                backgroundColor: project.status === "completed" ? "#dcfce7" : project.status === "active" ? "#dbeafe" : "#fef3c7",
                color: project.status === "completed" ? "#15803d" : project.status === "active" ? "#1d4ed8" : "#b45309",
                textTransform: "capitalize"
              }}>
                {project.status}
              </span>
            </div>
          ))}
        </div>
      </section>
    );
  } catch (error) {
    return (
      <section style={{ padding: "1.5rem", backgroundColor: "#fff5f5", borderRadius: "10px", border: "1px solid #feb2b2" }}>
        <h2 style={{ fontSize: "1.25rem", color: "#c53030", marginBottom: "0.5rem" }}>Projects</h2>
        <p style={{ color: "#9b2c2c", fontSize: "0.875rem", margin: 0 }}>Unable to load projects data at this moment.</p>
      </section>
    );
  }
}

// Simple design-matching loading skeletons
const SkeletonCard = ({ title }: { title: string }) => (
  <div style={{ padding: "1.5rem", backgroundColor: "#f8fafc", borderRadius: "10px", border: "1px solid #e2e8f0", animation: "pulse 1.5s infinite" }}>
    <h3 style={{ fontSize: "1.1rem", color: "#94a3b8", marginBottom: "1rem" }}>Loading {title}...</h3>
    <div style={{ height: "20px", backgroundColor: "#cbd5e1", borderRadius: "4px", marginBottom: "0.5rem", width: "80%" }} />
    <div style={{ height: "20px", backgroundColor: "#e2e8f0", borderRadius: "4px", width: "60%" }} />
  </div>
);

export default function DashboardPage() {
  return (
    <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "2.5rem 1rem" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "800", color: "#0f172a", marginBottom: "0.25rem" }}>Dashboard</h1>
      <p style={{ color: "#64748b", marginBottom: "2rem" }}>Progressive streaming rendering using Next.js Suspense boundaries.</p>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
        {/* Wrap each section in a Suspense boundary with a loading fallback */}
        <Suspense fallback={<SkeletonCard title="Users" />}>
          <UsersSection />
        </Suspense>

        <Suspense fallback={<SkeletonCard title="Projects" />}>
          <ProjectsSection />
        </Suspense>
      </div>
    </div>
  );
}
