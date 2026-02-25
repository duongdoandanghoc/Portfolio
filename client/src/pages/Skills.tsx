/* Skills Page - Minimalist Technical Design
   Interactive skill visualization with charts
*/

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { skills } from "@/lib/portfolioData";

export default function Skills() {
  // Prepare data for radar chart
  const radarData = [
    { name: "CUDA", value: 90 },
    { name: "C++", value: 88 },
    { name: "Linux", value: 85 },
    { name: "Python", value: 82 },
    { name: "IoT", value: 82 },
    { name: "OOP", value: 85 },
  ];

  const categoryData = [
    {
      category: "GPU & Parallel",
      avg: 86,
    },
    {
      category: "Programming",
      avg: 84,
    },
    {
      category: "Embedded & IoT",
      avg: 82,
    },
    {
      category: "System & Software",
      avg: 81,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Page Header */}
        <section className="py-16 bg-card border-b border-border">
          <div className="container">
            <h1 className="text-5xl font-bold text-foreground mb-4">Skills</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              A comprehensive overview of my technical expertise across embedded systems, GPU computing, and software development.
            </p>
          </div>
        </section>

        {/* Skills Overview */}
        <section className="py-20">
          <div className="container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
              {/* Skills Categories */}
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">
                  Technical Proficiency
                </h2>

                <div className="space-y-8">
                  {skills.map((skillGroup, idx) => (
                    <div key={idx}>
                      <h3 className="text-lg font-bold text-foreground mb-4">
                        {skillGroup.category}
                      </h3>

                      <div className="space-y-4">
                        {skillGroup.items.map((skill) => (
                          <div key={skill.name}>
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-foreground font-medium">
                                {skill.name}
                              </span>
                              <span className="text-accent font-bold">
                                {skill.level}%
                              </span>
                            </div>
                            <div className="skill-bar">
                              <div
                                className="skill-bar-fill"
                                style={{ width: `${skill.level}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Radar Chart */}
              <div className="flex items-center justify-center">
                <div className="w-full h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid
                        stroke="#e5e7eb"
                        strokeDasharray="3 3"
                      />
                      <PolarAngleAxis
                        dataKey="name"
                        stroke="#6b7280"
                        style={{ fontSize: "12px" }}
                      />
                      <PolarRadiusAxis
                        stroke="#6b7280"
                        style={{ fontSize: "12px" }}
                      />
                      <Radar
                        name="Proficiency"
                        dataKey="value"
                        stroke="#0d9488"
                        fill="#0d9488"
                        fillOpacity={0.6}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          padding: "8px 12px",
                        }}
                        formatter={(value) => `${value}%`}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Bar Chart by Category */}
            <div className="mb-20">
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Skills Distribution
              </h2>

              <div className="bg-card p-8 rounded-lg border border-border">
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryData}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="#e5e7eb"
                      />
                      <XAxis
                        dataKey="category"
                        stroke="#6b7280"
                        style={{ fontSize: "12px" }}
                      />
                      <YAxis
                        stroke="#6b7280"
                        style={{ fontSize: "12px" }}
                        domain={[0, 100]}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                        }}
                        formatter={(value) => `${value}%`}
                      />
                      <Bar
                        dataKey="avg"
                        fill="#0d9488"
                        radius={[8, 8, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Skill Highlights */}
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-8">
                Core Competencies
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 border border-border rounded-lg hover:border-accent transition-all">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    Performance Optimization
                  </h3>
                  <p className="text-foreground">
                    Expert in GPU acceleration with CUDA, achieving 38x speedup in parallel processing. Specialized in memory optimization and kernel-level tuning.
                  </p>
                </div>

                <div className="p-6 border border-border rounded-lg hover:border-accent transition-all">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    Embedded Systems
                  </h3>
                  <p className="text-foreground">
                    Proficient in Linux kernel development, character device drivers, and low-level system programming. Experience with ARM architecture and real-time systems.
                  </p>
                </div>

                <div className="p-6 border border-border rounded-lg hover:border-accent transition-all">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    IoT & Edge Computing
                  </h3>
                  <p className="text-foreground">
                    Experienced with ESP32, Arduino, and edge AI applications. Skilled in sensor integration, data logging, and real-time communication protocols.
                  </p>
                </div>

                <div className="p-6 border border-border rounded-lg hover:border-accent transition-all">
                  <h3 className="text-lg font-bold text-foreground mb-3">
                    Computer Vision
                  </h3>
                  <p className="text-foreground">
                    Developed real-time face recognition systems with greater than 95% accuracy. Experience with image processing, feature extraction, and deep learning integration.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
