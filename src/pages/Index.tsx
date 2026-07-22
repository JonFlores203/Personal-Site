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

      {/* PROJECTS ----------------------------------------------- */}
      <Window id="projects" title="PROJECTS">
        <SectionHead 
          icon={Folder} 
          image={null}
          label="Projects" 
          sub="Projects I'm working on" />
        <div className="window-row">
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </Window>

      {/* Blogs ----------------------------------------------- */}
      <Window id="blogs" title="BLOGS">
        <SectionHead 
          icon={Folder} 
          image={null}
          label="Blogs" 
          sub="Thoughts on my mind" />
        <div className="window-row">
          {blogs.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </Window>

      {/* ABOUT -------------------------------------------------- */}
      <Window id="about" title="ABOUT">
        <SectionHead 
          icon={Info} 
          image={null} 
          label="" 
          sub="Picture of my cat Milo" />
        <div className="flex-row">
          <div className="flex-column" style={{ flex: "2 1 360px" }}>
            <p>
              
            </p>
            <p>
              Currently exploring: graphics, design systems, and any excuse to
              use a monospaced font. Open to roles where craft, ownership, and
              taste actually matter.
            </p>
          </div>
        </div>
      </Window>

      {/* MY STORY -------------------------------------------------- */}
      <Window id="mylife" title="My Life">
        <SectionHead 
          icon={Info} 
          image={null} 
          label="" 
          sub="Picture of my cat Milo" />
        <div className="flex-row">
          <div className="flex-column" style={{ flex: "2 1 360px" }}>
            <h1 className="Intro">
              Hola Soy Jonathan!  
            </h1>
            <p className="Story">
            I'm a first generation Chicano and Mexican-American from California. 
            <p>
            My parents immigrated from Guerrero, Mexico in the late 1980s, at the age of 9 and 12 
            in search for new opportunities and a better life. 
            
            Some time later I was born in the heart of Orange County, CA where I 
            grew up in Santa Ana for the majority of my life. 
            </p>
            <br />
            Growing up, the value of education, hard work and perserverance was instilled by 
            in me by my parents everyday. I grew up in a place where uncertainty was constant, where struggles 
            focused on the survival of tomorrow, rather than the future. 
            School soon became a second home and I was fortunate enough to have great teachers
            and opportunities to grow.  
            With their support, I was able to pursue my passion for technology and attend 
            California Polytechnic University, San Luis Obispo (Cal Poly),where I graduated with a degree 
            in Computer Science and a concentration in Artificial Intelligence & Machine Learning.            
            </p>
            <br />
            Now that I've graduated, I'm working on building my career in the tech industry.
            After finding a place in the city of San Francisco, California, I have been able to explore 
            a city full of culture, history and innovation. I'm constantly meeting people of all different backgrounds
            and learning from their experiences. In times where the world feels uncertain, 
            and AI is transforming society culturally, economically, and environmentally,  I 
            want to be part of that change and shape the future in a positive way. 
            
            Furthermore, now that I've spent time to develop the tools that allow me create that change,
            I want to use my skills to give back to the community that raised me. 
            The human story began a long time ago, with the universe going back even farther.
            It's such a human thing to not only be ale to, but to want to share our stories and learn from one another.
            <br />
            And so this is my story.       
            <br /> - Jon        
          </div>  
        </div>
      </Window>
      
      {/* PHOTOGRAPHY -------------------------------------------- */}
      <Window id="photography" title="PHOTOGRAPHY">
        <SectionHead 
          icon={ImageIcon}
          image={null} 
          label="Photos of my Life" 
          sub="On film and digital" />
        <p className="muted tiny">
          Add or remove photos in <code>src/data/photos.js</code>. Drop image
          files into <code>public/photos/</code>.
        </p>
        <PhotoGallery photos={photos} />
      </Window>

      {/* RESUME ------------------------------------------------- */}
      <Window id="resume" title="RESUME / CAREER">
        <SectionHead 
          icon={FileText} 
          image={null}
          label="Resume" 
          sub="skills, docs, profiles" />
        <div className="flex-row">
          <div className="inset" style={{ flex: "1 1 240px" }}>
            <div className="tiny muted">SKILLS</div>
            <p style={{ margin: "6px 0 0" }}>
              JavaScript, TypeScript, React, Node, Python, CSS, design systems,
              prototyping, photography.
            </p>
          </div>
          <div className="inset" style={{ flex: "1 1 240px" }}>
            <div className="tiny muted">DOCUMENTS</div>
            <p style={{ margin: "6px 0 0" }}>
              <a href={links.resumeUrl}>Download Resume; (PDF)</a>
            </p>
          </div>
          <div className="inset" style={{ flex: "1 1 240px" }}>
            <div className="tiny muted">PROFILES</div>
            <p style={{ margin: "6px 0 0" }}>
              <a href={links.github} target="_blank" rel="noreferrer noopener">GitHub</a>
              <br />
              <a href={links.linkedin} target="_blank" rel="noreferrer noopener">LinkedIn</a>
            </p>
          </div>
        </div>
      </Window>

      {/* CONTACT ------------------------------------------------ */}
      <Window id="contact" title="CONTACT">
        <SectionHead 
          icon={Mail} 
          image={null}
          label="Contact" 
          sub="open channels" />
        <div className="inset">
          <p style={{ margin: 0 }}>Email: <a href={`mailto:${links.email}`}>{links.email}</a></p>
          <p style={{ margin: "4px 0 0" }}>GitHub: <a href={links.github} target="_blank" rel="noreferrer noopener">{links.github}</a></p>
          <p style={{ margin: "4px 0 0" }}>LinkedIn: <a href={links.linkedin} target="_blank" rel="noreferrer noopener">{links.linkedin}</a></p>
          
        </div>
      </Window>

      <footer className="site">
        &mdash; dont forget to be awesome &mdash;
      </footer>
    </div>
  );
};

export default Index;
