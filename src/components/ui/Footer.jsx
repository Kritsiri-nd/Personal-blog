import { Linkedin, Github, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="flex justify-between">
      <div className="flex gap-5 color-white">
        <span className="text-xl mx-5">Get in touch</span>
        <Linkedin />
        <Github />
        <Mail />
      </div>

      <a href="wwww.test.com" className="text-xl mx-5 underline">Home page</a>
    </footer>
  );
}
