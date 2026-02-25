/* Projects Page - Minimalist Technical Design
   Showcase all projects with detailed information
*/

import { ExternalLink, Github } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { projects } from "@/lib/portfolioData";

export default function Projects() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-16 bg-card border-b border-border">
          <div className="container">
            <h1 className="text-5xl font-bold text-foreground mb-4">Projects</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A collection of my technical projects showcasing expertise in embedded systems, GPU optimization, and IoT development.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20">
          <div className="container">
            <div className="space-y-8">
              {projects.map((project, idx) => (
                <div
                  key={project.id}
                  className="border border-border rounded-lg overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-lg"
                >
                  <div className="p-8">
                    {/* Project Header */}
                    <div className="mb-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h2 className="text-3xl font-bold text-foreground mb-2">
                            {project.title}
                          </h2>
                          <p className="text-sm text-muted-foreground font-mono">
                            {project.date}
                          </p>
                        </div>
                        <div className="text-4xl font-bold text-accent/20">
                          {String(idx + 1).padStart(2, "0")}
                        </div>
                      </div>
                      <div className="w-12 h-1 bg-gradient-to-r from-accent to-transparent"></div>
                    </div>

                    {/* Description */}
                    <p className="text-lg text-foreground mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-6">
                      <h3 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider">
                        Key Highlights
                      </h3>
                      <ul className="space-y-2">
                        {project.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3 text-foreground"
                          >
                            <span className="text-accent font-bold mt-1">•</span>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mb-6">
                      <h3 className="text-sm font-bold text-foreground mb-3 uppercase tracking-wider">
                        Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium border border-accent/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-4 pt-6 border-t border-border">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
                      >
                        <Github className="w-4 h-4" />
                        View on GitHub
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-20 bg-card">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-12">
              Project Statistics
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 border border-border rounded-lg">
                <div className="text-4xl font-bold text-accent mb-2">
                  {projects.length}
                </div>
                <p className="text-foreground font-medium">Total Projects</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Ranging from CUDA optimization to Linux kernel development
                </p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <div className="text-4xl font-bold text-accent mb-2">
                  {new Set(projects.flatMap((p) => p.technologies)).size}
                </div>
                <p className="text-foreground font-medium">Technologies Used</p>
                <p className="text-sm text-muted-foreground mt-2">
                  Diverse tech stack across embedded systems and software
                </p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <div className="text-4xl font-bold text-accent mb-2">
                  100%
                </div>
                <p className="text-foreground font-medium">Open Source</p>
                <p className="text-sm text-muted-foreground mt-2">
                  All projects available on GitHub
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
