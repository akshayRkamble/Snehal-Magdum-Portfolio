import { Card, CardContent } from "@/components/ui/card";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4" data-testid="about-title">About Me</h2>
          <div className="w-24 h-1 mx-auto bg-primary"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h4 className="text-2xl font-medium mb-4" data-testid="objective-title">Professional Objective</h4>
            <p className="text-lg leading-relaxed text-muted-foreground" data-testid="objective-description-1">
              I am an aspiring Full-Stack Developer with hands-on experience in Java, JavaScript, ReactJS, and Firebase.
              I'm passionate about creating efficient, user-centric applications and continuously learning new technologies
              to solve complex problems.
            </p>
            <p className="text-lg leading-relaxed text-muted-foreground" data-testid="objective-description-2">
              With a strong foundation in both frontend and backend development, I strive to build applications
              that not only meet technical requirements but also provide exceptional user experiences.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <Card className="mat-elevation-1">
                <CardContent className="flex items-center p-4">
                  <span className="material-icons text-blue-600 mr-3" data-testid="icon-education">school</span>
                  <div>
                    <h6 className="font-medium" data-testid="education-label">Education</h6>
                    <p className="text-sm text-muted-foreground" data-testid="education-value">B.Tech CSE - CGPA 8.4</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="mat-elevation-1">
                <CardContent className="flex items-center p-4">
                  <span className="material-icons text-green-600 mr-3" data-testid="icon-achievement">emoji_events</span>
                  <div>
                    <h6 className="font-medium" data-testid="achievement-label">Achievement</h6>
                    <p className="text-sm text-muted-foreground" data-testid="achievement-value">3rd Rank Academic Year</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="text-center">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=800"
              alt="Professional developer"
              className="w-80 h-80 object-cover rounded-full mx-auto mat-elevation-4"
              data-testid="profile-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
