export interface Project {
  title: string;
  category: string;
  year: string | number;
  blurb: string;
  tags: string[];
  gradient: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    title: "Blox - AI Chatbot",
    category: "Web App",
    year: 2024,
    blurb: "Real-time AI chatbot website using GPT Model.",
    tags: ["Next.js", "MongoDB", "Rest API", "Tailwind","GPT Model","Use Context"],
    gradient: "linear-gradient(135deg,#5b5bf5 0%,#1a1a3f 100%)",
    image: "/project1.png",
    liveUrl: "https://blox-chatbot-ai.vercel.app/",
    githubUrl: "https://github.com/MateenSohail-coder/blox-chatbot-ai",
  },

];