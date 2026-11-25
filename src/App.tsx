import React, { useState } from "react";
import {
  BASIC_INFO,
  DEVELOPER_SETUP_DATA,
  RESOURCES_DATA,
  SKILLS_DATA,
  WORK_ITEMS,
} from "./data/portfolioData";

type Page = "home" | "work" | "skills" | "resources" | "setup";

const NAV_ITEMS: [Page, string][] = [
  ["home", "Basic Info"],
  ["work", "Work"],
  ["skills", "Skills"],
  ["resources", "Resources"],
  ["setup", "Developer Setup"],
];

const cardStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "1.5rem",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.06)",
};

const pillStyle: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#eff6ff",
  color: "#1d4ed8",
  border: "1px solid #bfdbfe",
  borderRadius: "999px",
  padding: "0.25rem 0.65rem",
  fontSize: "0.8rem",
  fontWeight: 500,
};

export default function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#f8fafc",
        color: "#0f172a",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      }}
    >
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 10,
          backgroundColor: "#0f172a",
          color: "#f8fafc",
          borderBottom: "1px solid #1e293b",
          boxShadow: "0 2px 8px rgba(15, 23, 42, 0.15)",
        }}
      >
        <div
          style={{
            maxWidth: "1120px",
            margin: "0 auto",
            padding: "0.9rem 1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <button
            type="button"
            onClick={() => setPage("home")}
            style={{
              background: "none",
              border: "none",
              padding: 0,
              color: "#ffffff",
              fontSize: "1.15rem",
              fontWeight: 700,
              letterSpacing: "-0.01em",
              cursor: "pointer",
            }}
          >
            {BASIC_INFO.name}
          </button>

          <nav
            aria-label="Primary Navigation"
            style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap" }}
          >
            {NAV_ITEMS.map(([key, label]) => {
              const active = page === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPage(key)}
                  aria-current={active ? "page" : undefined}
                  style={{
                    padding: "0.48rem 0.9rem",
                    borderRadius: "8px",
                    border: active ? "1px solid #3b82f6" : "1px solid #334155",
                    backgroundColor: active ? "#2563eb" : "#1e293b",
                    color: "#ffffff",
                    fontSize: "0.9rem",
                    fontWeight: active ? 600 : 500,
                    cursor: "pointer",
                  }}
                >
                  {label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main
        style={{
          flex: 1,
          width: "100%",
          maxWidth: "1120px",
          margin: "0 auto",
          padding: "2.25rem 1.5rem 3rem",
          boxSizing: "border-box",
        }}
      >
        {page === "home" && (
          <section aria-labelledby="home-heading">
            <div
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "16px",
                padding: "2.25rem",
                boxShadow: "0 4px 16px rgba(15, 23, 42, 0.05)",
                marginBottom: "1.5rem",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "2rem",
              }}
            >
              <div style={{ flex: "1 1 420px" }}>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: "#dbeafe",
                    color: "#1e40af",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    padding: "0.3rem 0.75rem",
                    borderRadius: "999px",
                    marginBottom: "0.9rem",
                  }}
                >
                  {BASIC_INFO.institution} • {BASIC_INFO.location}
                </div>

                <h1
                  id="home-heading"
                  style={{
                    margin: "0 0 0.5rem",
                    fontSize: "2.25rem",
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    color: "#0f172a",
                  }}
                >
                  {BASIC_INFO.name}
                </h1>

                <p
                  style={{
                    margin: "0 0 1rem",
                    fontSize: "1.1rem",
                    fontWeight: 600,
                    color: "#2563eb",
                  }}
                >
                  {BASIC_INFO.role}
                </p>

                <p
                  style={{
                    margin: "0 0 1.5rem",
                    fontSize: "1rem",
                    lineHeight: 1.7,
                    color: "#334155",
                    maxWidth: "68ch",
                  }}
                >
                  {BASIC_INFO.summary}
                </p>

                <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
                  <button
                    type="button"
                    onClick={() => setPage("work")}
                    style={{
                      padding: "0.65rem 1.15rem",
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: "#2563eb",
                      color: "#ffffff",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Explore Work
                  </button>
                  <a
                    href={BASIC_INFO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "0.65rem 1.15rem",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#f8fafc",
                      color: "#0f172a",
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    GitHub Profile
                  </a>
                </div>
              </div>

              <div style={{ flex: "0 0 220px", textAlign: "center" }}>
                <img
                  src={BASIC_INFO.avatar}
                  alt={BASIC_INFO.name}
                  style={{
                    width: "210px",
                    height: "210px",
                    borderRadius: "20px",
                    objectFit: "cover",
                    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.12)",
                  }}
                />
              </div>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem",
              }}
            >
              {BASIC_INFO.focusAreas.map((area, index) => (
                <div key={area} style={cardStyle}>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#2563eb",
                      marginBottom: "0.35rem",
                    }}
                  >
                    0{index + 1}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "1rem", color: "#0f172a" }}>
                    {area}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "work" && (
          <section aria-labelledby="work-heading">
            <div style={{ marginBottom: "1.5rem" }}>
              <h1 id="work-heading" style={{ margin: "0 0 0.4rem", fontSize: "1.9rem" }}>
                Work
              </h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "1rem" }}>
                Selected full-stack, data dashboard, UI system, and web applications.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {WORK_ITEMS.map((project) => (
                <article
                  key={project.id}
                  style={{
                    ...cardStyle,
                    padding: 0,
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      style={{
                        width: "100%",
                        height: "190px",
                        objectFit: "cover",
                        display: "block",
                        borderBottom: "1px solid #e2e8f0",
                      }}
                    />

                    <div style={{ padding: "1.35rem 1.5rem 0.5rem" }}>
                      <div
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                          color: "#2563eb",
                          marginBottom: "0.35rem",
                        }}
                      >
                        {project.category}
                      </div>
                      <h2 style={{ margin: "0 0 0.55rem", fontSize: "1.3rem", color: "#0f172a" }}>
                        {project.title}
                      </h2>
                      <p
                        style={{
                          margin: "0 0 0.9rem",
                          color: "#334155",
                          lineHeight: 1.6,
                          fontSize: "0.95rem",
                        }}
                      >
                        {project.description}
                      </p>
                      <ul
                        style={{
                          margin: "0 0 1rem",
                          paddingLeft: "1.15rem",
                          color: "#475569",
                          fontSize: "0.9rem",
                          lineHeight: 1.5,
                        }}
                      >
                        {project.highlights.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ padding: "0 1.5rem 1.4rem" }}>
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "0.4rem",
                        marginBottom: "1rem",
                      }}
                    >
                      {project.techList.map((tech) => (
                        <span key={tech} style={pillStyle}>
                          {tech}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        color: "#2563eb",
                        fontWeight: 600,
                        textDecoration: "none",
                        fontSize: "0.92rem",
                      }}
                    >
                      View Project on GitHub →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "skills" && (
          <section aria-labelledby="skills-heading">
            <div style={{ marginBottom: "1.5rem" }}>
              <h1 id="skills-heading" style={{ margin: "0 0 0.4rem", fontSize: "1.9rem" }}>
                Skills
              </h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "1rem", maxWidth: "70ch" }}>
                {SKILLS_DATA.summary}
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {SKILLS_DATA.categories.map((group) => (
                <div key={group.title} style={cardStyle}>
                  <h2
                    style={{
                      margin: "0 0 0.9rem",
                      fontSize: "1.15rem",
                      color: "#0f172a",
                      borderBottom: "1px solid #f1f5f9",
                      paddingBottom: "0.6rem",
                    }}
                  >
                    {group.title}
                  </h2>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {group.items.map((item) => (
                      <span key={item} style={pillStyle}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "resources" && (
          <section aria-labelledby="resources-heading">
            <div style={{ marginBottom: "1.5rem" }}>
              <h1 id="resources-heading" style={{ margin: "0 0 0.4rem", fontSize: "1.9rem" }}>
                Resources
              </h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "1rem" }}>
                Key documentation and references used in full-stack and containerized development.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {RESOURCES_DATA.map((res) => (
                <div
                  key={res.id}
                  style={{
                    ...cardStyle,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <span style={{ ...pillStyle, marginBottom: "0.75rem" }}>{res.badge}</span>
                    <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.15rem" }}>{res.title}</h2>
                    <p style={{ margin: "0 0 1rem", color: "#475569", lineHeight: 1.55 }}>
                      {res.summary}
                    </p>
                  </div>
                  <a
                    href={res.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: "#2563eb", fontWeight: 600, textDecoration: "none" }}
                  >
                    Open Documentation →
                  </a>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "setup" && (
          <section aria-labelledby="setup-heading">
            <div style={{ marginBottom: "1.5rem" }}>
              <h1 id="setup-heading" style={{ margin: "0 0 0.4rem", fontSize: "1.9rem" }}>
                Developer Setup
              </h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "1rem" }}>
                Editor, shell, typography, and local-to-Docker deployment environment.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "1.25rem",
              }}
            >
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>VS Code Setup</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6 }}>
                  {DEVELOPER_SETUP_DATA.vscodeSetup}
                </p>
              </div>
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Terminal Setup</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6 }}>
                  {DEVELOPER_SETUP_DATA.terminalSetup}
                </p>
              </div>
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Preferred Editor Font</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6 }}>
                  {DEVELOPER_SETUP_DATA.preferredFont}
                </p>
              </div>
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.1rem" }}>Build &amp; Container Workflow</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6 }}>
                  {DEVELOPER_SETUP_DATA.workflowNotes}
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer
        style={{
          backgroundColor: "#ffffff",
          borderTop: "1px solid #e2e8f0",
          padding: "1.25rem 1.5rem",
          textAlign: "center",
          color: "#64748b",
          fontSize: "0.88rem",
        }}
      >
        {BASIC_INFO.name} • {BASIC_INFO.institution} • Coding Assignment 14
      </footer>
    </div>
  );
}
