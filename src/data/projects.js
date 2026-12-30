// EDIT: add / remove projects here. Status: "Active" | "Ongoing" | "Archived"
// Each project can include an `icon` from lucide-react for visual personality.
import { Code2, Music, FlaskConical } from "lucide-react";

export const projects = [
  {
    title: "MeadMetrics",
    status: "Active",
    description: "A forecasting tool for home brewers who want to track fermentation.",
    body: [
      "MeadMetrics brings together two of my interests, winemaking and machine learning. The question behind it is simple. Given the readings from a batch so far, how might fermentation progress?",
      "I’m working on time-series predictions in Python with Nixtla and scikit-learn, using pandas for data and Matplotlib for visualization.",
    ],
    tags: ["Python", "Nixtla", "Scikit-learn", "Pandas", "Matplotlib"],
    gitlink: "https://github.com/JonFlores203/MeadMetrics",
    pagelink: "/projects/meadmetrics",
    icon: FlaskConical,
  },
  {
    title: "AmalgaMix",
    status: "Archived",
    description: "AmalgaMix is a Machine Learning full-stack application that connects to Spotify, analyzes playlists, and generates personalized recommendations.",
    tags: ["Keras", "FastAPI", "PyTorch", "React", "Node.js", "Spotify API"],
    gitlink: "https://github.com/JonFlores203/AmalgaMix",
    icon: Music,
  },
  {
    title: "PicTune",
    status: "Archived",
    description: "An experiment in AI music generation.",
    tags: ["Experiment", "CLI"],
    gitlink: "https://github.com/JonFlores203/PicTune",
    icon: Code2,
  },
];
