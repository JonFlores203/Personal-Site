// EDIT: add / remove projects here. Status: "Active" | "Ongoing" | "Archived"
// Each project can include an `icon` from lucide-react for visual personality.
import { Code2, Camera, FlaskConical } from "lucide-react";

export const projects = [
  {
    title: "MeadMetrics - AI Fermentation Tool",
    status: "Active",
    description: "A time-series Fermentation prediction tool. Focused for at home brewers looking to gain insight into their fermentation process.",
    tags: ["Python", "Nixtla", "Scikit-learn", "Pandas", "Matplotlib"],
    link: "https://github.com/JonFlores203/MeadMetrics",
    icon: Code2,
  },
  {
    title: "AmalgaMix - ML Spotify Playlist Generator",
    status: "Archived",
    description: "AmalgaMix is a Machine Learning full-stack application that connects to Spotify, analyzes playlists, and generates personalized recommendations.",
    tags: ["Keras", "FastAPI", "PyTorch", "React", "Node.js", "Spotify API"],
    link: "https://github.com/JonFlores203/AmalgaMix",
    icon: FlaskConical,
  },
  {
    title: "PicTune - AI Music Generator",
    status: "Archived",
    description: "An experimental tool I built to learn a new pattern. Kept here for posterity.",
    tags: ["Experiment", "CLI"],
    link: "https://github.com/JonFlores203/PicTune",
    icon: FlaskConical,
  },
  {
    title: "StarStruck - AI Astronomy Tool",
    status: "Active",
    description: "A curated, slowly growing collection of recent photo work.",
    tags: ["Photography", "Gallery", "Archive"],
    link: "#photography",
    icon: Camera, 
  },
  {
    title: "Personal Website",
    status: "Archived",
    description: "An experimental tool I built to learn a new pattern. Kept here for posterity.",
    tags: ["Experiment", "CLI"],
    link: "https://github.com/yourname/strange-system",
    icon: FlaskConical,
  },
  {
    title: "Plus - Event Companion Matching Platform",
    status: "Archived",
    description: "A platform designed to match users looking for a +1 with others who are available to accompany them to events.",
    tags: ["Prisma", "Next.js", "Tailwind CSS", "Node.js", "PostgreSQL"],
    link: "https://github.com/yourname/strange-system",
    icon: FlaskConical,
  },
];
