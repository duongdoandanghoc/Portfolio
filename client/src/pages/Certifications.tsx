/* Certifications Page - Minimalist Technical Design
   Professional certifications and credentials
*/

import { Award, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { certifications, extracurricular } from "@/lib/portfolioData";

export default function Certifications() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-16 bg-card border-b border-border">
          <div className="container">
            <h1 className="text-5xl font-bold text-foreground mb-4">
              Certifications & Activities
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Professional certifications and extracurricular involvement.
            </p>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-20">
          <div className="container">
            <h2 className="text-4xl font-bold text-foreground mb-12">
              Certifications
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certifications.map((cert) => (
                <div
                  key={cert.id}
                  className="p-6 border border-border rounded-lg hover:border-accent transition-all duration-300 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <Award className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-foreground">
                          {cert.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground font-mono">
                      {cert.date}
                    </p>
                  </div>

                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-accent font-medium hover:gap-3 transition-all"
                  >
                    View Certificate
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Extracurricular Activities */}
        <section className="py-20 bg-card">
          <div className="container">
            <h2 className="text-4xl font-bold text-foreground mb-12">
              Extracurricular Activities
            </h2>

            <div className="space-y-6">
              {extracurricular.map((activity) => (
                <div
                  key={activity.id}
                  className="p-6 border border-border rounded-lg hover:border-accent transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-foreground">
                        {activity.position}
                      </h3>
                      <p className="text-lg text-accent font-mono">
                        {activity.organization}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground font-mono">
                      {activity.period}
                    </span>
                  </div>

                  <p className="text-foreground leading-relaxed">
                    {activity.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills & Interests */}
        <section className="py-20">
          <div className="container">
            <h2 className="text-4xl font-bold text-foreground mb-12">
              Interests & Hobbies
            </h2>

            <div className="bg-card p-8 rounded-lg border border-border">
              <p className="text-lg text-foreground mb-6">
                Beyond technical work, I have diverse interests that shape my perspective and creativity:
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  "Technical",
                  "Research & Learning",
                  "Book",
                  "Music",
                  "Sport",
                  "Pet",
                  "Game",
                  "Travel",
                ].map((interest) => (
                  <div
                    key={interest}
                    className="p-4 bg-background border border-border rounded-lg text-center hover:border-accent transition-all"
                  >
                    <p className="text-foreground font-medium">{interest}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
