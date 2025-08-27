import { Card, CardContent } from "@/components/ui/card";

interface Achievement {
  icon: string;
  iconColor: string;
  title: string;
  description: string;
}

interface Leadership {
  icon: string;
  iconColor: string;
  title: string;
  description: string;
}

const achievements: Achievement[] = [
  {
    icon: "star",
    iconColor: "text-yellow-600",
    title: "3rd Rank in Academic Year (2023-2024)",
    description: "Achieved outstanding academic performance ranking 3rd in the academic year with consistent excellence.",
  },
  {
    icon: "workspace_premium",
    iconColor: "text-green-600",
    title: "Project Competition Winner at Reflex Event",
    description: "Won the project competition demonstrating technical innovation and problem-solving skills.",
  },
];

const leadership: Leadership[] = [
  {
    icon: "engineering",
    iconColor: "text-blue-600",
    title: "Team Leader of Capstone Project",
    description: "Led a multidisciplinary team through the capstone project, demonstrating project management and technical leadership skills.",
  },
  {
    icon: "celebration",
    iconColor: "text-purple-600",
    title: "Cultural Event Co-Ordinator",
    description: "Coordinated cultural events at FUSION 2K23 & 2K24, managing logistics and team coordination.",
  },
  {
    icon: "psychology",
    iconColor: "text-red-600",
    title: "Competitive Programming Event Co-Ordinator",
    description: "Organized and managed competitive programming events, fostering technical skills development.",
  },
];

export default function AchievementsSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4" data-testid="achievements-title">Achievements & Leadership</h2>
          <div className="w-24 h-1 mx-auto bg-primary"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-medium mb-8 flex items-center" data-testid="achievements-section-title">
              <span className="material-icons text-yellow-600 mr-3">emoji_events</span>
              Achievements
            </h3>

            <div className="space-y-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="mat-elevation-1">
                  <CardContent className="flex items-start space-x-4 p-6">
                    <div className="bg-yellow-100 p-3 rounded-full">
                      <span className={`material-icons ${achievement.iconColor}`} data-testid={`achievement-icon-${index}`}>
                        {achievement.icon}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium mb-2" data-testid={`achievement-title-${index}`}>{achievement.title}</h4>
                      <p className="text-muted-foreground" data-testid={`achievement-description-${index}`}>
                        {achievement.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Leadership Positions */}
          <div>
            <h3 className="text-2xl font-medium mb-8 flex items-center" data-testid="leadership-section-title">
              <span className="material-icons text-blue-600 mr-3">groups</span>
              Leadership Positions
            </h3>

            <div className="space-y-6">
              {leadership.map((position, index) => (
                <Card key={index} className="mat-elevation-1">
                  <CardContent className="flex items-start space-x-4 p-6">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <span className={`material-icons ${position.iconColor}`} data-testid={`leadership-icon-${index}`}>
                        {position.icon}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-lg font-medium mb-2" data-testid={`leadership-title-${index}`}>{position.title}</h4>
                      <p className="text-muted-foreground" data-testid={`leadership-description-${index}`}>
                        {position.description}
                      </p>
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
