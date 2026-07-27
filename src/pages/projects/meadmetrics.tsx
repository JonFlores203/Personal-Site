// Edit:
//   src/data/links.js     - name, tagline, email, social links, resume URL
//   src/data/projects.js  - project list (each can include a Lucide `icon`)
//   src/data/photos.js    - photo gallery
import {
  User, Volume2, Info, Image as ImageIcon, Folder, FileText, Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar.jsx";
import Window from "@/components/Window.jsx";
import MusicPlayer from "@/components/MusicPlayer.jsx";
import ProjectCard from "@/components/ProjectCard.jsx";
import PhotoGallery from "@/components/PhotoGallery.jsx";
import IconChip from "@/components/IconChip.jsx";
import { projects } from "@/data/projects.js";
import { blogs } from "@/data/blogs.js";
import { photos } from "@/data/photo_section.js";
import { photo_icons } from "@/data/photo_icons.js";
import { links } from "@/data/links.js";
import "@/styles/retro.css";


// IMAGES 
const profilePhoto = photo_icons.find((photo) => photo.id === "profile");



// Small helper for the icon-chip + label row at the top of a section.
function SectionHead({ icon, image, label, sub }) {
  return (
    <div className="section-head">
      <IconChip
        icon={icon}
        image={image}
        placeholder={label}
        title={label}
      />

      <div className="meta">
        <span className="label">{label}</span>
        {sub && <span className="sub">{sub}</span>}
      </div>
    </div>
  );
}

const Index = () => {
  return (
    <div className="app">
      <Navbar />
      {/* HERO --------------------------------------------------- */}
      <Window id="home" title="JonFlores203" className="hero">
        <SectionHead 
          icon={User}
          image={profilePhoto?.src} 
          label={'Jonathan Flores'} 
          sub="San Francisco, California" />
        <p className="lead">{links.tagline}</p>
        <div className="inset" style={{ marginBottom: 12 }}>
          <p style={{ margin: 0 }}>
            Hello World! 
            <br
            />I'm making this website with the goal to gain wisdom, be curious, interesting and do good. 
            Inspired in an age where where the "greats" are a few clicks away, it's hard to not want to be part of the process.
            I love the human story and want to document my life, as well as share the things I find interesting.
            We're only here for so long, and I'm here to make the most of it while having a good time.
            <br />
          </p>
        </div>

        <div className="hero-actions">
          <a className="btn" href="#contact" role="button">Contact</a>
          <a className="btn" href="#resume" role="button">Resume</a>
          <a className="btn" href="#projects" role="button">Projects</a>
          <a className="btn" href="#blogs" role="button">Blogs</a>
          <a className="btn" href="#about" role="button">About</a>
          <a className="btn" href="#mylife" role="button">My Life</a>
          <a className="btn" href="#photography" role="button">Photos</a>
        </div>
      </Window>

      
      <footer className="site">
        &mdash; dont forget to be awesome &mdash;
      </footer>
    </div>
  );
};

export default Index;
