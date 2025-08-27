import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface Project {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  color: string;
}

const projects: Project[] = [
  {
    title: "Ozone Layer Depletion Analysis and Prediction",
    description: "Developed a comprehensive machine learning model to analyze 40 years of ozone layer data using advanced time series algorithms for future predictions.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    technologies: ["Python", "Machine Learning", "CNN", "FB Prophet", "Streamlit"],
    color: "blue",
  },
  {
    title: "Online Bakery Management System",
    description: "Built a real-time online bakery store with seamless order placement and payment processing using Firebase for backend infrastructure.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    technologies: ["ReactJS", "Firebase", "JavaScript", "HTML/CSS"],
    color: "green",
  },
  {
    title: "Bank Management System",
    description: "Comprehensive banking system with account management, transactions, and JWT-based authentication deployed on AWS with optimized database performance.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
    technologies: ["Java", "MySQL", "JWT", "AWS", "Tomcat"],
    color: "purple",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4" data-testid="projects-title">Featured Projects</h2>
          <div className="w-24 h-1 mx-auto bg-primary"></div>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="project-card mat-elevation-2 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover"
                data-testid={`project-image-${index}`}
              />

              <CardContent className="p-6">
                <h4 className="text-xl font-medium mb-3" data-testid={`project-title-${index}`}>{project.title}</h4>
                <p className="text-muted-foreground mb-4 line-clamp-3" data-testid={`project-description-${index}`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge
                      key={techIndex}
                      variant="secondary"
                      className={`bg-${project.color}-100 text-${project.color}-800`}
                      data-testid={`project-tech-${index}-${techIndex}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Button className="flex-1" data-testid={`project-live-${index}`}>
                    <span className="material-icons mr-1 text-sm">launch</span>
                    View Live
                  </Button>
                  <Button variant="outline" className="flex-1" data-testid={`project-code-${index}`}>
                    <span className="material-icons mr-1 text-sm">code</span>
                    Code
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
