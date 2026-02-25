/* Education Page - Minimalist Technical Design
   Academic background and coursework
*/

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { education, coursework } from "@/lib/portfolioData";

export default function Education() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-16 bg-card border-b border-border">
          <div className="container">
            <h1 className="text-5xl font-bold text-foreground mb-4">Education</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Academic background and specialized coursework in embedded systems, parallel computing, and IoT.
            </p>
          </div>
        </section>

        {/* Education Timeline */}
        <section className="py-20">
          <div className="container">
            <div className="space-y-12">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="border-l-4 border-accent pl-8 py-4 relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute -left-3 top-6 w-6 h-6 bg-accent rounded-full border-4 border-background"></div>

                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-foreground mb-2">
                      {edu.degree}
                    </h2>
                    <p className="text-lg text-accent font-mono mb-2">
                      {edu.major}
                    </p>
                    <p className="text-muted-foreground">
                      {edu.school}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <p className="text-sm font-bold text-foreground mb-1">
                        Duration
                      </p>
                      <p className="text-foreground">
                        {edu.startDate} - {edu.endDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground mb-1">
                        GPA
                      </p>
                      <p className="text-foreground">{edu.gpa}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm font-bold text-foreground mb-2">
                      Focus Areas
                    </p>
                    <p className="text-foreground">{edu.focus}</p>
                  </div>

                  <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                    <p className="text-sm font-bold text-accent mb-2">
                      Achievement
                    </p>
                    <p className="text-foreground">{edu.achievement}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coursework */}
        <section className="py-20 bg-card">
          <div className="container">
            <h2 className="text-4xl font-bold text-foreground mb-12">
              Relevant Coursework
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Hardware & Interfacing */}
              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Hardware & Interfacing
                </h3>
                <ul className="space-y-2">
                  {coursework.hardware.map((course, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-foreground">
                      <span className="text-accent font-bold mt-1">→</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Software & Computation */}
              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Software & Computation
                </h3>
                <ul className="space-y-2">
                  {coursework.software.map((course, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-foreground">
                      <span className="text-accent font-bold mt-1">→</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Systems & Security */}
              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-4">
                  Systems & Security
                </h3>
                <ul className="space-y-2">
                  {coursework.systems.map((course, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-foreground">
                      <span className="text-accent font-bold mt-1">→</span>
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
