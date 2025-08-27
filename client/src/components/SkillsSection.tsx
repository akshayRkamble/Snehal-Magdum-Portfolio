import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  icon: string;
  iconColor: string;
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    icon: "code",
    iconColor: "text-blue-600",
    title: "Programming Languages",
    skills: ["Java", "JavaScript", "HTML", "CSS", "MySQL"],
  },
  {
    icon: "widgets",
    iconColor: "text-green-600",
    title: "Frameworks & Libraries",
    skills: ["ReactJS", "JDBC", "Java Standard Library", "JSON"],
  },
  {
    icon: "build",
    iconColor: "text-purple-600",
    title: "Tools & Technologies",
    skills: ["VS Code", "Git", "GitHub", "Firebase", "AWS"],
  },
  {
    icon: "storage",
    iconColor: "text-orange-600",
    title: "Databases",
    skills: ["MySQL", "Firebase Realtime DB"],
  },
  {
    icon: "school",
    iconColor: "text-red-600",
    title: "Relevant Courses",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS"],
  },
  {
    icon: "psychology",
    iconColor: "text-teal-600",
    title: "Machine Learning",
    skills: ["Python", "CNN", "FB Prophet", "Streamlit"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4" data-testid="skills-title">Technical Skills</h2>
          <div className="w-24 h-1 mx-auto bg-primary"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="mat-elevation-2">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <span className={`material-icons ${category.iconColor} text-3xl mr-4`} data-testid={`skill-icon-${index}`}>
                    {category.icon}
                  </span>
                  <h4 className="text-xl font-medium" data-testid={`skill-title-${index}`}>{category.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 px-3 py-1"
                      data-testid={`skill-badge-${index}-${skillIndex}`}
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
    </section>
  );
}
