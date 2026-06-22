import React, { useEffect, useRef } from "react";

const projects = [
  {
    title: "Food Ordering App",
    description:
      "Built a full-stack e-commerce platform with authentication, product management, cart, and order processing.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/rajithmacbookin-create/-food-delivery-app",
    demo: "https://food-delivery-app-liart-three.vercel.app/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" viewBox="0 0 24 24">
        <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm10 0c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-14.5-16h-.5a1 1 0 0 0 0 2h.19l2.6 9.59A2 2 0 0 0 6.72 16H18a2 2 0 0 0 1.94-1.5L21.5 7H5.21L4.5 4.41A1 1 0 0 0 3.5 2z"/>
      </svg>
    ),
    iconBg: "linear-gradient(135deg, #e11d48, #9f1239)",
    accentColor: "#e11d48",
  },
  {
    title: "Quick AI",
    description:
      "Developed a web application that leverages OpenAI's API to provide quick and accurate responses to user queries.",
    tech: ["React", "Node.js", "AI API"],
    github: "https://github.com/rajithmacbookin-create/QuickAi",
    demo: "https://quick-ai-eight-rosy.vercel.app/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" viewBox="0 0 24 24">
        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
      </svg>
    ),
    iconBg: "linear-gradient(135deg, #6366f1, #4338ca)",
    accentColor: "#6366f1",
  },
  {
    title: "Chat App",
    description:"created a real-time chat application with user authentication, chat rooms, and message history using WebSockets",
    tech: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/rajithmacbookin-create/chat-app",
    demo: "https://chat-app-gamma-ecru-68.vercel.app/",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="white" viewBox="0 0 24 24">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm1 14.93V17a1 1 0 0 1-2 0v-.07A8 8 0 0 1 4.07 11H5a1 1 0 0 1 0 2H4.07A8 8 0 0 1 11 4.07V5a1 1 0 0 1 2 0v.07A8 8 0 0 1 19.93 11H19a1 1 0 0 1 0-2h.93A8 8 0 0 1 13 16.93zM12 10a2 2 0 1 0 2 2 2 2 0 0 0-2-2z"/>
      </svg>
    ),
    iconBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    accentColor: "#3b82f6",
  },
];

const techColors = {
  React: { bg: "rgba(97,218,251,0.15)", color: "#61dafb", border: "rgba(97,218,251,0.3)" },
  "Node.js": { bg: "rgba(104,160,99,0.15)", color: "#68a063", border: "rgba(104,160,99,0.3)" },
  MongoDB: { bg: "rgba(71,162,72,0.15)", color: "#47a248", border: "rgba(71,162,72,0.3)" },
  "Express.js": { bg: "rgba(200,200,200,0.1)", color: "#cccccc", border: "rgba(200,200,200,0.2)" },
  "OpenAI API": { bg: "rgba(16,163,127,0.15)", color: "#10a37f", border: "rgba(16,163,127,0.3)" },
};

function ProjectCard({ title, description, tech, github, demo, icon, iconBg, accentColor, index }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              card.style.opacity = "1";
              card.style.transform = "translateY(0)";
            }, index * 150);
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.1 }
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [index]);

  const handleMouseEnter = (e) => {
    const card = e.currentTarget;
    card.style.transform = "translateY(-10px)";
    card.style.boxShadow = `0 20px 40px rgba(0,0,0,0.5), 0 0 30px ${accentColor}33`;
    card.style.borderColor = `${accentColor}66`;
    card.style.transition = "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease";
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 8px 24px rgba(0,0,0,0.4)";
    card.style.borderColor = "rgba(255,255,255,0.08)";
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        background: "rgba(15,20,40,0.85)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: "20px",
        padding: "32px 28px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        backdropFilter: "blur(12px)",
        cursor: "default",
      }}
    >
      {/* Icon */}
      <div style={{
        width: "72px",
        height: "72px",
        borderRadius: "18px",
        background: iconBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginBottom: "4px",
      }}>
        {icon}
      </div>

      <h3 style={{ color: "#ffffff", fontSize: "20px", fontWeight: "700", margin: 0 }}>{title}</h3>
      <p style={{ color: "#94a3b8", fontSize: "14px", lineHeight: "1.65", margin: 0 }}>{description}</p>

      {/* Tech badges */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        {tech.map((t) => {
          const c = techColors[t] || { bg: "rgba(255,255,255,0.1)", color: "#fff", border: "rgba(255,255,255,0.2)" };
          return (
            <span key={t} style={{
              fontSize: "12px",
              fontWeight: "500",
              padding: "4px 10px",
              borderRadius: "999px",
              background: c.bg,
              color: c.color,
              border: `1px solid ${c.border}`,
            }}>{t}</span>
          );
        })}
      </div>

      {/* Buttons */}
      <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
        <a
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "10px 16px",
            background: accentColor,
            color: "#ffffff",
            borderRadius: "10px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
            border: "none",
            transition: "opacity 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "scale(1.03)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/>
          </svg>
          Live Demo
        </a>

        <a
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            padding: "10px 16px",
            background: "transparent",
            color: "#ffffff",
            borderRadius: "10px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "14px",
            border: "1px solid rgba(255,255,255,0.25)",
            transition: "background 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "scale(1.03)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.transform = "scale(1)"; }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577v-2.165c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.745.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.047.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.653 1.652.242 2.873.118 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.625-5.476 5.92.43.372.823 1.102.823 2.222v3.293c0 .322.218.694.825.576C20.565 21.796 24 17.298 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
          GitHub
        </a>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      style={{
        padding: "80px 8%",
        minHeight: "100vh",
        background: "#060b1a",
        fontFamily: "'Inter', 'Segoe UI', Arial, sans-serif",
        position: "relative",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "60px" }}>
        <p style={{
          fontSize: "13px",
          fontWeight: "600",
          letterSpacing: "3px",
          color: "#e11d48",
          textTransform: "uppercase",
          marginBottom: "12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
        }}>
          <span style={{ display: "inline-block", width: "32px", height: "1px", background: "#e11d48" }} />
          My Work
          <span style={{ display: "inline-block", width: "32px", height: "1px", background: "#e11d48" }} />
        </p>
        <h2 style={{ fontSize: "52px", fontWeight: "800", color: "#ffffff", margin: "0 0 16px" }}>
          Projects
        </h2>
        <div style={{ width: "48px", height: "3px", background: "linear-gradient(90deg,#e11d48,#3b82f6)", margin: "0 auto 20px", borderRadius: "2px" }} />
        <p style={{ color: "#94a3b8", fontSize: "16px", maxWidth: "500px", margin: "0 auto", lineHeight: "1.7" }}>
          Here are some of my projects that I've built with passion and modern technologies.
        </p>
      </div>

      {/* Cards grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "24px",
        maxWidth: "1100px",
        margin: "0 auto",
      }}>
        {projects.map((project, index) => (
          <ProjectCard key={project.title} {...project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;