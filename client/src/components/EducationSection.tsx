import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

interface Certification {
  title: string;
  institution: string;
  period: string;
  skills: string[];
  color: string;
}

const educationData: Education[] = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    institution: "Ashokrao Mane Group of Institutions, Vathar",
    period: "2021 – 2024",
    grade: "CGPA: 8.4",
  },
  {
    degree: "Diploma in Computer Science and Engineering",
    institution: "Karmaveer Bhaurao Patil Polytechnic, Satara",
    period: "2019 – 2021",
    grade: "Marks: 87.77%",
  },
  {
    degree: "Secondary School Certificate",
    institution: "Smt. R. P. K. Kanya Vidyamandir, Umbraj",
    period: "2017",
    grade: "Marks: 91.80%",
  },
];

const certifications: Certification[] = [
  {
    title: "Java Full Stack Developer",
    institution: "The Kiran Academy",
    period: "Mar 2024 to May 2025",
    skills: ["Java", "MySQL", "React", "HTML/CSS", "JavaScript"],
    color: "blue",
  },
  {
    title: "AWS Cloud Essentials and Configurations",
    institution: "Domain Academy",
    period: "Jun to Aug 2020",
    skills: ["EC2", "S3", "VPS"],
    color: "orange",
  },
  {
    title: "Web Developer from Scratch",
    institution: "Coursera",
    period: "Feb 2021 to Jan 2022",
    skills: ["HTML", "CSS", "JavaScript"],
    color: "green",
  },
];

export default function EducationSection() {
  return (
    <section id="education" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4" data-testid="education-title">Education & Certifications</h2>
          <div className="w-24 h-1 mx-auto bg-primary"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education Timeline */}
          <div>
            <h3 className="text-2xl font-medium mb-8 flex items-center" data-testid="education-section-title">
              <span className="material-icons text-blue-600 mr-3">school</span>
              Education
            </h3>

            <div className="space-y-8">
              {educationData.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <Card className="mat-elevation-1">
                    <CardContent className="p-6">
                      <h4 className="text-lg font-medium mb-2" data-testid={`education-degree-${index}`}>{edu.degree}</h4>
                      <p className="text-primary font-medium mb-2" data-testid={`education-institution-${index}`}>{edu.institution}</p>
                      <p className="text-muted-foreground mb-2" data-testid={`education-period-${index}`}>{edu.period}</p>
                      <div className="flex items-center">
                        <span className="material-icons text-green-600 mr-2 text-sm">star</span>
                        <span className="font-medium" data-testid={`education-grade-${index}`}>{edu.grade}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-medium mb-8 flex items-center" data-testid="certifications-section-title">
              <span className="material-icons text-green-600 mr-3">verified</span>
              Certifications & Training
            </h3>

            <div className="space-y-6">
              {certifications.map((cert, index) => (
                <Card key={index} className="mat-elevation-1">
                  <CardContent className="p-6">
                    <h4 className="text-lg font-medium mb-2" data-testid={`certification-title-${index}`}>{cert.title}</h4>
                    <p className="text-primary font-medium mb-2" data-testid={`certification-institution-${index}`}>{cert.institution}</p>
                    <p className="text-muted-foreground mb-3" data-testid={`certification-period-${index}`}>{cert.period}</p>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge
                          key={skillIndex}
                          variant="secondary"
                          className={`bg-${cert.color}-100 text-${cert.color}-800`}
                          data-testid={`certification-skill-${index}-${skillIndex}`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
