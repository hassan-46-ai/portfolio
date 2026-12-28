export const site = {
  name: "Mohamed Hassan", title: "Flutter Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  intro: "I’m a Flutter Developer passionate about building responsive, scalable, and user-focused mobile applications. I enjoy transforming ideas into practical digital solutions using Flutter, Dart, and modern software development principles.",
  links: [["GitHub", process.env.NEXT_PUBLIC_GITHUB_URL], ["LinkedIn", process.env.NEXT_PUBLIC_LINKEDIN_URL],
    ["Email", process.env.NEXT_PUBLIC_EMAIL && `mailto:${process.env.NEXT_PUBLIC_EMAIL}`]].filter((l): l is [string, string] => !!l[1]),
};
export const skills: Record<string, string[]> = {
  "Languages": ["Dart", "Python", "C++", "Java"],
  "Mobile development": ["Flutter", "FlutterFlow", "Responsive UI", "Material Design"],
  "State management": ["Bloc", "Cubit", "Provider"],
  "Architecture": ["MVVM", "Clean Architecture", "OOP"],
  "Backend integration": ["REST APIs", "HTTP", "Dio", "JSON", "Firebase Authentication"],
  "Storage": ["SharedPreferences", "Local storage"],
  "Tools": ["Git", "GitHub", "Android Studio", "VS Code", "Figma"],
};
export interface Project {
  slug: string; name: string; summary: string; topics: string[];
  status?: "Completed" | "In progress" | "Planned";
  /* Fill these only after checking the source code. */
  technologies?: string[]; features?: string[]; architecture?: string;
  challenges?: { problem: string; solution: string }[];
  screenshots?: string[]; repo?: string; demo?: string;
}
export const projects: Project[] = [
  {
    demo: "https://github.com/hassan-46-ai/cova-mart-demo-app/releases/download/v3.0.0/app-release.apk",
    slug: "cova-mart",
    status:"Completed",
    name: "Cova Mart",
    summary: "An offline-first grocery shopping and product catalogue application.",
    screenshots: ["/images/cova/cova-1.png", "/images/cova/cova-2.png","/images/cova/cova-3.png","/images/cova/cova-4.png","/images/cova/cova-5.png","/images/cova/cova-6.png","/images/cova/cova-7.png","/images/cova/cova-8.png","/images/cova/cova-9.png","/images/cova/cova-10.png"],
    topics: ["Local product catalogue", "Bundled product images", "Offline functionality", "Product categories and browsing", "Performance optimisation","Developed an offline-first data system using local JSON catalogues and bundled product images.","Implemented product pagination, image caching, category filtering, and OpenStreetMap-based delivery location selection."],
  },
  {
    slug: "media-downloader",
        status:"Completed",
    demo: "https://github.com/hassan-46-ai/youtube_downloader/releases/download/v2.0.0/app-arm64-v8a-release.apk",

    name: "Media Downloader",
    summary: "A mobile media downloading application.",
    screenshots: ["/images/media/media-3.png", "/images/media/media-1.png","/images/media/media-2.png","/images/media/media-4.png"],

    topics: ["Android native integration", "Download queue management", "File handling", "Error handling"],
  },
  {
    slug: "password-manager",
        status:"Completed",
    demo: "https://github.com/hassan-46-ai/lock/releases/download/v1.0.0/app-release.apk",

    name: "Password Manager",
    summary: "A password generation and management project.",
        screenshots: ["/images/lock/lock-1.png", "/images/lock/lock-2.png","/images/lock/lock-3.png"],

    topics: ["Password generation", "Password management","Implemented AES-256-GCM encryption to protect stored credentials","Integrated automatic synchronization to keep password data updated across devices.","Implemented screenshot protection to prevent capturing sensitive application content"],
  },
  {
    slug: "car-wash",
        status:"Completed",
    demo: "https://github.com/hassan-46-ai/wash_it/releases/download/v1.0.0/app-release.apk",

    name: " Wash it",
    summary: "A mobile application for car washing services.",
            screenshots: ["/images/washit/washit-1.png", "/images/washit/washit-2.png","/images/washit/washit-3.png","/images/washit/washit-4.png","/images/washit/washit-5.png","/images/washit/washit-6.png"],

    topics: ["Details coming soon"],
  },
];