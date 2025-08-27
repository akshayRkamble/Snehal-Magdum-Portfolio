import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

interface ContactInfo {
  icon: string;
  iconColor: string;
  title: string;
  value: string;
}

const contactInfo: ContactInfo[] = [
  {
    icon: "email",
    iconColor: "text-blue-600",
    title: "Email",
    value: "snehalmagdum88048@gmail.com",
  },
  {
    icon: "phone",
    iconColor: "text-green-600",
    title: "Phone",
    value: "(+91) 8805887043",
  },
];

const socialLinks = [
  { icon: "code", color: "bg-gray-900 hover:bg-gray-800", label: "GitHub" },
  { icon: "business", color: "bg-blue-600 hover:bg-blue-700", label: "LinkedIn" },
  { icon: "person", color: "bg-purple-600 hover:bg-purple-700", label: "Portfolio" },
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. I'll get back to you soon!",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-primary mb-4" data-testid="contact-title">Get In Touch</h2>
          <div className="w-24 h-1 mx-auto bg-primary"></div>
          <p className="text-lg mt-6 max-w-2xl mx-auto text-muted-foreground" data-testid="contact-description">
            I'm always interested in new opportunities and collaborations. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            {contactInfo.map((contact, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="bg-blue-100 p-4 rounded-full">
                  <span className={`material-icons ${contact.iconColor} text-2xl`} data-testid={`contact-icon-${index}`}>
                    {contact.icon}
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-medium" data-testid={`contact-label-${index}`}>{contact.title}</h4>
                  <p className="text-muted-foreground" data-testid={`contact-value-${index}`}>{contact.value}</p>
                </div>
              </div>
            ))}

            {/* Social Links */}
            <div className="flex space-x-4 pt-6">
              {socialLinks.map((social, index) => (
                <Button
                  key={index}
                  className={`${social.color} text-white p-3 transition-colors`}
                  size="icon"
                  data-testid={`social-link-${index}`}
                >
                  <span className="material-icons">{social.icon}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <Card className="mat-elevation-2">
            <CardContent className="p-8">
              <h3 className="text-2xl font-medium mb-6" data-testid="contact-form-title">Send a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="block text-sm font-medium mb-2">
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    required
                    data-testid="input-name"
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="block text-sm font-medium mb-2">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your.email@example.com"
                    required
                    data-testid="input-email"
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Your message..."
                    required
                    data-testid="textarea-message"
                  />
                </div>

                <Button type="submit" className="w-full" data-testid="button-send-message">
                  <span className="material-icons mr-2">send</span>
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
