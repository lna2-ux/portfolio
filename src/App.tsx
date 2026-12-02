import React, { useMemo, useState } from "react";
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

const WORK_FILTERS = ["All", "Rails", "React & TS", "Python & Data", "PHP & SQL"] as const;
const RESOURCE_FILTERS = ["All", "Frontend", "Backend & Data", "DevOps & CI"] as const;

const cardStyle: React.CSSProperties = {
  backgroundColor: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "14px",
  padding: "1.5rem",
  boxShadow: "0 1px 3px rgba(15, 23, 42, 0.05)",
};

const tagStyle: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: "#f1f5f9",
  color: "#1e293b",
  border: "1px solid #cbd5e1",
  borderRadius: "999px",
  padding: "0.24rem 0.65rem",
  fontSize: "0.78rem",
  fontWeight: 500,
};

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [workFilter, setWorkFilter] = useState<(typeof WORK_FILTERS)[number]>("All");
  const [workSearch, setWorkSearch] = useState("");
  const [resourceFilter, setResourceFilter] = useState<(typeof RESOURCE_FILTERS)[number]>("All");

  const filteredWork = useMemo(() => {
    const q = workSearch.trim().toLowerCase();
    return WORK_ITEMS.filter((item) => {
      const matchesStack = workFilter === "All" || item.stackType === workFilter;
      if (!matchesStack) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.techList.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [workFilter, workSearch]);

  const filteredResources = useMemo(() => {
    if (resourceFilter === "All") return RESOURCES_DATA;
    return RESOURCES_DATA.filter((r) => r.topic === resourceFilter);
  }, [resourceFilter]);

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
          zIndex: 20,
          backgroundColor: "#0f172a",
          color: "#f8fafc",
          borderBottom: "1px solid #1e293b",
          boxShadow: "0 2px 10px rgba(15, 23, 42, 0.14)",
        }}
      >
        <div
          style={{
            maxWidth: "1140px",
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
              fontSize: "1.1rem",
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
                    fontSize: "0.88rem",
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
          maxWidth: "1140px",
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
              <div style={{ flex: "1 1 440px" }}>
                <div
                  style={{
                    display: "inline-block",
                    backgroundColor: "#eff6ff",
                    color: "#1d4ed8",
                    border: "1px solid #bfdbfe",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    padding: "0.3rem 0.75rem",
                    borderRadius: "999px",
                    marginBottom: "0.9rem",
                  }}
                >
                  {BASIC_INFO.location} • {BASIC_INFO.institution}
                </div>

                <h1
                  id="home-heading"
                  style={{
                    margin: "0 0 0.45rem",
                    fontSize: "2.3rem",
                    lineHeight: 1.15,
                    letterSpacing: "-0.02em",
                    color: "#0f172a",
                  }}
                >
                  {BASIC_INFO.name}
                </h1>

                <p
                  style={{
                    margin: "0 0 0.75rem",
                    fontSize: "1.08rem",
                    fontWeight: 600,
                    color: "#2563eb",
                  }}
                >
                  {BASIC_INFO.role}
                </p>

                <p
                  style={{
                    margin: "0 0 0.9rem",
                    fontSize: "1.02rem",
                    fontWeight: 600,
                    color: "#1e293b",
                    lineHeight: 1.5,
                  }}
                >
                  {BASIC_INFO.headline}
                </p>

                <p
                  style={{
                    margin: "0 0 1.5rem",
                    fontSize: "0.98rem",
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
                      padding: "0.65rem 1.2rem",
                      borderRadius: "8px",
                      border: "none",
                      backgroundColor: "#2563eb",
                      color: "#ffffff",
                      fontSize: "0.92rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    View Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => setPage("skills")}
                    style={{
                      padding: "0.65rem 1.2rem",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#ffffff",
                      color: "#0f172a",
                      fontSize: "0.92rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    Technical Skills
                  </button>
                  <a
                    href={BASIC_INFO.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "0.65rem 1.2rem",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      backgroundColor: "#f8fafc",
                      color: "#0f172a",
                      fontSize: "0.92rem",
                      fontWeight: 600,
                      textDecoration: "none",
                    }}
                  >
                    GitHub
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
                gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
                gap: "1rem",
              }}
            >
              {BASIC_INFO.highlights.map((item) => (
                <div key={item.label} style={cardStyle}>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      color: "#64748b",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {item.label}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: "0.98rem", color: "#0f172a" }}>
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "work" && (
          <section aria-labelledby="work-heading">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "flex-end",
                gap: "1rem",
                marginBottom: "1.25rem",
              }}
            >
              <div>
                <h1 id="work-heading" style={{ margin: "0 0 0.35rem", fontSize: "1.9rem" }}>
                  Work
                </h1>
                <p style={{ margin: 0, color: "#475569", fontSize: "0.98rem" }}>
                  Selected full-stack, component system, data dashboard, and web applications.
                </p>
              </div>

              <input
                type="search"
                value={workSearch}
                onChange={(e) => setWorkSearch(e.target.value)}
                placeholder="Search projects or stack..."
                aria-label="Search projects or stack"
                style={{
                  padding: "0.52rem 0.85rem",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  backgroundColor: "#ffffff",
                  fontSize: "0.9rem",
                  minWidth: "230px",
                }}
              />
            </div>

            <div
              style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "1.5rem" }}
            >
              {WORK_FILTERS.map((filter) => {
                const active = workFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setWorkFilter(filter)}
                    style={{
                      padding: "0.4rem 0.85rem",
                      borderRadius: "999px",
                      border: active ? "1px solid #2563eb" : "1px solid #cbd5e1",
                      backgroundColor: active ? "#2563eb" : "#ffffff",
                      color: active ? "#ffffff" : "#334155",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            {filteredWork.length === 0 ? (
              <div style={cardStyle}>
                <p style={{ margin: 0, color: "#475569" }}>
                  No matching projects found. Clear the search or select another filter.
                </p>
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
                  gap: "1.25rem",
                }}
              >
                {filteredWork.map((project) => (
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
                            fontSize: "0.76rem",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.04em",
                            color: "#2563eb",
                            marginBottom: "0.3rem",
                          }}
                        >
                          {project.category}
                        </div>
                        <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.28rem", color: "#0f172a" }}>
                          {project.title}
                        </h2>
                        <p
                          style={{
                            margin: "0 0 0.85rem",
                            color: "#334155",
                            lineHeight: 1.6,
                            fontSize: "0.94rem",
                          }}
                        >
                          {project.summary}
                        </p>
                        <ul
                          style={{
                            margin: "0 0 1rem",
                            paddingLeft: "1.15rem",
                            color: "#475569",
                            fontSize: "0.88rem",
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
                          <span key={tech} style={tagStyle}>
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: "#2563eb",
                          fontWeight: 600,
                          textDecoration: "none",
                          fontSize: "0.9rem",
                        }}
                      >
                        View Repository →
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {page === "skills" && (
          <section aria-labelledby="skills-heading">
            <div style={{ marginBottom: "1.5rem" }}>
              <h1 id="skills-heading" style={{ margin: "0 0 0.4rem", fontSize: "1.9rem" }}>
                Skills
              </h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "0.98rem", maxWidth: "70ch" }}>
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
                      fontSize: "1.12rem",
                      color: "#0f172a",
                      borderBottom: "1px solid #f1f5f9",
                      paddingBottom: "0.6rem",
                    }}
                  >
                    {group.title}
                  </h2>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                    {group.items.map((item) => (
                      <span key={item} style={tagStyle}>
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
            <div style={{ marginBottom: "1.1rem" }}>
              <h1 id="resources-heading" style={{ margin: "0 0 0.4rem", fontSize: "1.9rem" }}>
                Resources
              </h1>
              <p style={{ margin: 0, color: "#475569", fontSize: "0.98rem" }}>
                Official documentation and references for frontend, backend, and DevOps workflows.
              </p>
            </div>

            <div
              style={{ display: "flex", gap: "0.45rem", flexWrap: "wrap", marginBottom: "1.5rem" }}
            >
              {RESOURCE_FILTERS.map((filter) => {
                const active = resourceFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setResourceFilter(filter)}
                    style={{
                      padding: "0.4rem 0.85rem",
                      borderRadius: "999px",
                      border: active ? "1px solid #2563eb" : "1px solid #cbd5e1",
                      backgroundColor: active ? "#2563eb" : "#ffffff",
                      color: active ? "#ffffff" : "#334155",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                gap: "1.25rem",
              }}
            >
              {filteredResources.map((res) => (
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
                    <span style={{ ...tagStyle, marginBottom: "0.75rem" }}>{res.badge}</span>
                    <h2 style={{ margin: "0 0 0.45rem", fontSize: "1.12rem" }}>{res.title}</h2>
                    <p
                      style={{
                        margin: "0 0 1rem",
                        color: "#475569",
                        lineHeight: 1.55,
                        fontSize: "0.92rem",
                      }}
                    >
                      {res.summary}
                    </p>
                  </div>
                  <a
                    href={res.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: "#2563eb",
                      fontWeight: 600,
                      textDecoration: "none",
                      fontSize: "0.9rem",
                    }}
                  >
                    Open Reference →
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
              <p style={{ margin: 0, color: "#475569", fontSize: "0.98rem" }}>
                Editor configuration, terminal environment, typography, and container workflow.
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
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.08rem" }}>VS Code Setup</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6, fontSize: "0.94rem" }}>
                  {DEVELOPER_SETUP_DATA.vscodeSetup}
                </p>
              </div>
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.08rem" }}>Terminal Setup</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6, fontSize: "0.94rem" }}>
                  {DEVELOPER_SETUP_DATA.terminalSetup}
                </p>
              </div>
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.08rem" }}>Preferred Editor Font</h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6, fontSize: "0.94rem" }}>
                  {DEVELOPER_SETUP_DATA.preferredFont}
                </p>
              </div>
              <div style={cardStyle}>
                <h2 style={{ margin: "0 0 0.5rem", fontSize: "1.08rem" }}>
                  Build &amp; Container Workflow
                </h2>
                <p style={{ margin: 0, color: "#334155", lineHeight: 1.6, fontSize: "0.94rem" }}>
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
          fontSize: "0.86rem",
        }}
      >
        {BASIC_INFO.name} • {BASIC_INFO.program}
      </footer>
    </div>
  );
}
