import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = 64;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center"
      style={{
        background: "linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center text-primary-foreground">
          <h1 className="fade-in-up mb-6" data-testid="hero-name">
            Snehal Magdum
          </h1>
          <h3 className="fade-in-up-delay-1 text-xl md:text-2xl font-normal mb-8 opacity-90" data-testid="hero-title">
            Full-Stack Developer
          </h3>
          <p className="fade-in-up-delay-2 text-lg md:text-xl max-w-3xl mx-auto mb-12 opacity-80 leading-relaxed" data-testid="hero-description">
            Aspiring Full-Stack Developer with hands-on experience in Java, JavaScript, ReactJS, and Firebase.
            Looking to leverage web development skills and problem-solving abilities in a growth-oriented environment.
          </p>

          <div className="fade-in-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="bg-white text-primary hover:bg-gray-100 mat-elevation-2 px-8 py-6 text-base font-medium"
              data-testid="button-download-resume"
            >
              <span className="material-icons mr-2">download</span>
              Download Resume
            </Button>
            <Button
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary px-8 py-6 text-base font-medium"
              onClick={() => scrollToSection("projects")}
              data-testid="button-view-projects"
            >
              <span className="material-icons mr-2">work</span>
              View Projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
