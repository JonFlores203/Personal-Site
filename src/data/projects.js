// EDIT: add / remove projects here. Status: "Active" | "Ongoing" | "Archived"
// Each project can include an `icon` from lucide-react for visual personality.
import { Code2, Camera, FlaskConical } from "lucide-react";

export const projects = [
  {
    title: "MeadMetrics - AI Fermentation Tool",
    status: "Active",
    description: "A time-series Fermentation prediction tool. Focused for at home brewers looking to gain insight into their fermentation process.",
    tags: ["Python", "Nixtla", "Scikit-learn", "Pandas", "Matplotlib"],
    gitlink: "https://github.com/JonFlores203/MeadMetrics",
    pagelink: "/projects/meadmetrics",
    icon: Code2,
  },
  {
    title: "AmalgaMix - ML Spotify Playlist Generator",
    status: "Archived",
    description: "AmalgaMix is a Machine Learning full-stack application that connects to Spotify, analyzes playlists, and generates personalized recommendations.",
    tags: ["Keras", "FastAPI", "PyTorch", "React", "Node.js", "Spotify API"],
    gitlink: "https://github.com/JonFlores203/AmalgaMix",
    pagelink: "https://github.com/yourname/strange-system",
    icon: FlaskConical,
  },
  {
    title: "PicTune - AI Music Generator",
    status: "Archived",
    description: "An experimental tool I built to learn a new pattern. Kept here for posterity.",
    tags: ["Experiment", "CLI"],
    gitlink: "https://github.com/JonFlores203/PicTune",
    pagelink: "https://github.com/yourname/strange-system",
    icon: FlaskConical,
  },
];
