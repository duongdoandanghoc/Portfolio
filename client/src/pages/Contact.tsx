/* Contact Page - Minimalist Technical Design
   Contact information and social links
*/

import { Mail, Phone, MapPin, Github, Linkedin, ExternalLink } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { personalInfo } from "@/lib/portfolioData";

export default function Contact() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-16 bg-card border-b border-border">
          <div className="container">
            <h1 className="text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Feel free to reach out for collaborations, opportunities, or just a friendly chat about embedded systems and technology.
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">
                  Contact Information
                </h2>

                <div className="space-y-6">
                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg mt-1">
                      <Mail className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        Email
                      </h3>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="text-foreground hover:text-accent transition-colors"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg mt-1">
                      <Phone className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        Phone
                      </h3>
                      <a
                        href={`tel:${personalInfo.phone}`}
                        className="text-foreground hover:text-accent transition-colors"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg mt-1">
                      <MapPin className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground mb-1">
                        Location
                      </h3>
                      <p className="text-foreground">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="my-8 border-t border-border"></div>

                {/* Social Links */}
                <h3 className="text-lg font-bold text-foreground mb-6">
                  Follow Me
                </h3>

                <div className="space-y-3">
                  <a
                    href="https://github.com/duongdoandanghoc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                  >
                    <Github className="w-5 h-5 text-accent" />
                    <span className="text-foreground font-medium">GitHub</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                  </a>

                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                  >
                    <Linkedin className="w-5 h-5 text-accent" />
                    <span className="text-foreground font-medium">LinkedIn</span>
                    <ExternalLink className="w-4 h-4 text-muted-foreground ml-auto" />
                  </a>
                </div>
              </div>

              {/* Message Card */}
              <div className="flex flex-col justify-center">
                <div className="bg-card p-8 rounded-lg border border-border">
                  <h2 className="text-2xl font-bold text-foreground mb-4">
                    Let's Connect
                  </h2>

                  <p className="text-foreground mb-6 leading-relaxed">
                    I'm always interested in hearing about new projects, opportunities in embedded systems, IoT, and GPU computing. Whether you want to discuss technology, collaborate on a project, or just chat, feel free to reach out!
                  </p>

                  <div className="space-y-4">
                    <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                      <p className="text-sm font-bold text-accent mb-2">
                        Response Time
                      </p>
                      <p className="text-foreground">
                        I typically respond to messages within 24-48 hours.
                      </p>
                    </div>

                    <div className="p-4 bg-accent/5 border border-accent/20 rounded-lg">
                      <p className="text-sm font-bold text-accent mb-2">
                        Timezone
                      </p>
                      <p className="text-foreground">
                        Vietnam Standard Time (GMT+7)
                      </p>
                    </div>
                  </div>

                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="mt-6 block w-full py-3 px-6 bg-accent text-accent-foreground font-bold rounded-lg text-center hover:shadow-lg transition-all duration-300 hover:scale-105"
                  >
                    Send Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-20 bg-card">
          <div className="container">
            <h2 className="text-3xl font-bold text-foreground mb-8">
              What I'm Looking For
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Collaboration
                </h3>
                <p className="text-foreground">
                  Open to collaborating on projects involving embedded systems, GPU optimization, IoT applications, and computer vision.
                </p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Opportunities
                </h3>
                <p className="text-foreground">
                  Interested in internships, research positions, and full-time roles in embedded systems, edge AI, and system optimization.
                </p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Knowledge Exchange
                </h3>
                <p className="text-foreground">
                  Happy to discuss technical topics, share experiences, and learn from others in the tech community.
                </p>
              </div>

              <div className="p-6 border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground mb-3">
                  Mentorship
                </h3>
                <p className="text-foreground">
                  Interested in both mentoring and being mentored by experienced professionals in the field.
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
