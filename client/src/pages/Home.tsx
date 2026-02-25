/* Home Page - Minimalist Technical Design
   Hero section with introduction and featured projects
*/

import { ArrowRight, Github, Mail } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { personalInfo, projects, stats } from "@/lib/portfolioData";

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 md:py-32 overflow-hidden">
          {/* Background Pattern */}
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/rv8Fs2noCpEY2eNZ1xCY8m/sandbox/UPvpfV3J275UIHHde6lMhn-img-1_1772001256000_na1fn_aGVyby10ZWNoLXBhdHRlcm4.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvcnY4RnMybm9DcEVZMmVOWjF4Q1k4bS9zYW5kYm94L1VQdnBmVjNKMjc1VUlISGRlNmxNaG4taW1nLTFfMTc3MjAwMTI1NjAwMF9uYTFmbl9hR1Z5YnkxMFpXTm9MWEJoZEhSbGNtNC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=hb~VCsnYiyYBdGpa3UnuGbDufcm7W~vFmpV-PyMU3BuD3nn0GHQ6eoY5z3Ek2ggfPDnspXhtw8aIt8fAy-wy9cD0v5nMbreMDvBWcXtxY~hVKODTvguvhbDH4BkysE5KKCgoYFXdcGtCpvmAXrQ2t2PmD3GqZqYPqcMBG9M2lyekordZPiwx5tdTrhIG0PepJDmyeNKZ1Cid07d31B~sS9-t5ZMYK1DGXqlNiBRw8k2iBa7hHtz17L4CvDgXELIRIVC848EHD78pg0o-JePwHvQmW~iLfPg63q~Ny3m4ohVlEi3seacS5dLPsY~DWn660ru5Zrj0LEUvjBTl6d8CEg__')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          ></div>

          <div className="container relative z-10">
            <div className="max-w-3xl">
              {/* Greeting */}
              <div className="inline-block mb-6">
                <span className="text-accent font-mono text-sm">Hello, I'm</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
                {personalInfo.name}
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 font-mono">
                {personalInfo.title}
              </p>

              {/* Bio */}
              <p className="text-lg text-foreground mb-8 max-w-2xl leading-relaxed">
                {personalInfo.bio}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link href="/projects">
                  <button className="flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105">
                    View My Work
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </Link>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-accent text-accent font-medium rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300"
                >
                  <Mail className="w-4 h-4" />
                  Get in Touch
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">
                    {stats.projects}
                  </div>
                  <p className="text-sm text-muted-foreground">Projects</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">
                    {stats.skills}
                  </div>
                  <p className="text-sm text-muted-foreground">Skills</p>
                </div>
                <div>
                  <div className="text-3xl font-bold text-accent mb-2">
                    {stats.certifications}
                  </div>
                  <p className="text-sm text-muted-foreground">Certifications</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 bg-card">
          <div className="container">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Featured Projects
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="project-card group"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{project.date}</p>
                  </div>

                  <p className="text-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1 bg-secondary text-foreground rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
                  >
                    View Project
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link href="/projects">
                <button className="inline-flex items-center gap-2 px-6 py-3 border border-accent text-accent font-medium rounded-lg hover:bg-accent hover:text-accent-foreground transition-all duration-300">
                  View All Projects
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Skills Preview */}
        <section className="py-20">
          <div className="container">
            <div className="mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Core Expertise
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-accent to-transparent"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "GPU & Parallel Computing",
                  skills: ["CUDA", "GPU Optimization", "Parallel Computing", "OpenMP"],
                },
                {
                  title: "Embedded Systems & IoT",
                  skills: ["Linux Kernel", "Device Driver", "Arduino", "ESP32"],
                },
                {
                  title: "Programming Languages",
                  skills: ["C++", "C", "Python", "ARM Assembly"],
                },
                {
                  title: "System Architecture",
                  skills: ["Memory Management", "OOP", "Data Structures", "Computer Vision"],
                },
              ].map((category, idx) => (
                <div key={idx} className="p-6 border border-border rounded-lg">
                  <h3 className="text-lg font-bold text-foreground mb-4">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
