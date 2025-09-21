import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Mail, MapPin, Phone, Globe, Github, Linkedin } from "lucide-react"

export default function Component() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
        {/* Header Section */}
        <div className="bg-slate-900 text-white p-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-4xl font-bold mb-2">Sarah Johnson</h1>
              <p className="text-xl text-slate-300 mb-4">Senior Full Stack Developer</p>
              <p className="text-slate-400 max-w-2xl leading-relaxed">
                Passionate full-stack developer with 6+ years of experience building scalable web applications.
                Specialized in React, Node.js, and cloud technologies with a focus on user experience and performance
                optimization.
              </p>
            </div>
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-slate-700 rounded-full flex items-center justify-center text-4xl font-bold">
                SJ
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Contact Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Mail className="w-4 h-4" />
              <span>sarah.johnson@email.com</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Phone className="w-4 h-4" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Globe className="w-4 h-4" />
              <span>sarahjohnson.dev</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Experience Section */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-blue-600 rounded"></div>
                  Work Experience
                </h2>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Senior Full Stack Developer</CardTitle>
                          <CardDescription className="text-blue-600 font-medium">TechCorp Solutions</CardDescription>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <CalendarDays className="w-4 h-4" />
                          2021 - Present
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>
                          Led development of a customer portal serving 50,000+ users, improving user satisfaction by 40%
                        </li>
                        <li>
                          Architected and implemented microservices using Node.js and Docker, reducing system downtime
                          by 60%
                        </li>
                        <li>Mentored 3 junior developers and established code review processes</li>
                        <li>
                          Optimized database queries and implemented caching strategies, improving page load times by
                          35%
                        </li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Full Stack Developer</CardTitle>
                          <CardDescription className="text-blue-600 font-medium">StartupXYZ</CardDescription>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <CalendarDays className="w-4 h-4" />
                          2019 - 2021
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>Built responsive web applications using React, Redux, and Material-UI</li>
                        <li>Developed RESTful APIs with Express.js and MongoDB</li>
                        <li>Implemented automated testing with Jest and Cypress, achieving 90% code coverage</li>
                        <li>Collaborated with design team to create pixel-perfect user interfaces</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">Frontend Developer</CardTitle>
                          <CardDescription className="text-blue-600 font-medium">Digital Agency Pro</CardDescription>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-500">
                          <CalendarDays className="w-4 h-4" />
                          2018 - 2019
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-disc list-inside space-y-2 text-gray-700">
                        <li>Developed custom WordPress themes and plugins for client websites</li>
                        <li>Created interactive web experiences using JavaScript and CSS animations</li>
                        <li>Optimized websites for SEO and performance, achieving 95+ PageSpeed scores</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Projects Section */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <div className="w-1 h-6 bg-green-600 rounded"></div>
                  Featured Projects
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">E-Commerce Platform</CardTitle>
                      <CardDescription>Full-stack online store with payment integration</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm mb-3">
                        Built a complete e-commerce solution with React, Node.js, and Stripe integration. Features
                        include user authentication, product catalog, shopping cart, and order management.
                      </p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">React</Badge>
                        <Badge variant="secondary">Node.js</Badge>
                        <Badge variant="secondary">MongoDB</Badge>
                        <Badge variant="secondary">Stripe</Badge>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Task Management App</CardTitle>
                      <CardDescription>Collaborative project management tool</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700 text-sm mb-3">
                        Developed a real-time task management application with team collaboration features,
                        drag-and-drop functionality, and progress tracking.
                      </p>
                      <div className="flex flex-wrap gap-1">
                        <Badge variant="secondary">Next.js</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">Prisma</Badge>
                        <Badge variant="secondary">Socket.io</Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Skills Section */}
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-5 bg-purple-600 rounded"></div>
                  Technical Skills
                </h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Frontend</h3>
                    <div className="flex flex-wrap gap-1">
                      <Badge>React</Badge>
                      <Badge>Next.js</Badge>
                      <Badge>TypeScript</Badge>
                      <Badge>Tailwind CSS</Badge>
                      <Badge>Vue.js</Badge>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Backend</h3>
                    <div className="flex flex-wrap gap-1">
                      <Badge>Node.js</Badge>
                      <Badge>Express.js</Badge>
                      <Badge>Python</Badge>
                      <Badge>PostgreSQL</Badge>
                      <Badge>MongoDB</Badge>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 mb-2">Tools & Cloud</h3>
                    <div className="flex flex-wrap gap-1">
                      <Badge>AWS</Badge>
                      <Badge>Docker</Badge>
                      <Badge>Git</Badge>
                      <Badge>Vercel</Badge>
                      <Badge>Figma</Badge>
                    </div>
                  </div>
                </div>
              </section>

              {/* Education Section */}
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-5 bg-orange-600 rounded"></div>
                  Education
                </h2>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-base">Bachelor of Computer Science</CardTitle>
                    <CardDescription>University of California, Berkeley</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <CalendarDays className="w-4 h-4" />
                      2014 - 2018
                    </div>
                    <p className="text-sm text-gray-600 mt-2">Graduated Magna Cum Laude, GPA: 3.8/4.0</p>
                  </CardContent>
                </Card>
              </section>

              {/* Certifications */}
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-5 bg-red-600 rounded"></div>
                  Certifications
                </h2>
                <div className="space-y-3">
                  <div className="text-sm">
                    <div className="font-medium text-gray-800">AWS Certified Developer</div>
                    <div className="text-gray-600">Amazon Web Services • 2023</div>
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-gray-800">React Developer Certification</div>
                    <div className="text-gray-600">Meta • 2022</div>
                  </div>
                </div>
              </section>

              {/* Social Links */}
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <div className="w-1 h-5 bg-indigo-600 rounded"></div>
                  Connect
                </h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Github className="w-4 h-4" />
                    <span>github.com/sarahjohnson</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Linkedin className="w-4 h-4" />
                    <span>linkedin.com/in/sarahjohnson</span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
