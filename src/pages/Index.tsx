import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { BookOpen, Mail, Briefcase, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import Window from "@/components/Window";
import ProjectCard from "@/components/ProjectCard";
import PhotoGallery from "@/components/PhotoGallery";
import { projects } from "@/data/projects";
import { blogs } from "@/data/blogs";
import { photos } from "@/data/photo_section";
import { portrait } from "@/data/photo_icons";
import { links } from "@/data/links";
import { story } from "@/data/story";

function Journal() {
  const track = useRef<HTMLDivElement>(null);
  const [controls, setControls] = useState({ prev: false, next: false });

  useEffect(() => {
    const row = track.current;
    function update() {
      setControls({
        prev: row.scrollLeft > 1,
        next: row.scrollLeft + row.clientWidth < row.scrollWidth - 1,
      });
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(row);
    row.addEventListener("scroll", update);
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", update);
    };
  }, []);

  function move(direction: number) {
    const row = track.current;
    const step = row.children[1].getBoundingClientRect().left - row.children[0].getBoundingClientRect().left;
    row.scrollBy({ left: direction * step });
  }

  return (
    <Window id="blogs" title="04 / Journal">
      <div className="journal-track" ref={track}>
        {blogs.map(post => (
          <Link className="inset journal" key={post.pagelink} to={post.pagelink}>
            <BookOpen size={22} />
            <div><h2>{post.title}</h2><span>{post.description}</span></div>
            <span className="mono">Read →</span>
          </Link>
        ))}
      </div>
      {(controls.prev || controls.next) && (
        <div className="journal-controls">
          <button aria-label="Previous journal entry" disabled={!controls.prev} onClick={() => move(-1)}><ChevronLeft /></button>
          <button aria-label="Next journal entry" disabled={!controls.next} onClick={() => move(1)}><ChevronRight /></button>
        </div>
      )}
    </Window>
  );
}

export default function Index() {
  return (
    <>
      <div id="home" className="desktop">
        <Window title="01 / Profile" className="hero">
          <div className="identity" id="about">
            <img src={portrait} alt={links.name} />
            <div>
              <div className="mono">¡Hola! Soy</div>
              <h1>{links.name}</h1>
              <div className="location"><MapPin size={14} /> {links.location}</div>
            </div>
          </div>
          <div className="inset">
            <p>{links.intro}</p>
            <div className="muted">{links.tagline}</div>
          </div>
          <div className="hero-actions">
            <Link className="btn" to="/#mylife">My story ↓</Link>
            <Link className="btn" to="/#blogs">Read my journal</Link>
            <Link className="btn" to="/#contact">Say hello</Link>
          </div>
        </Window>
        {photos.length > 0 && <Window id="photography" title="02 / Photography">
          <PhotoGallery photos={photos} />
        </Window>}
      </div>
      <Window id="projects" title="03 / Projects">
        <div className="window-row">
          {projects.map(project => <ProjectCard key={project.title} project={project} />)}
        </div>
      </Window>
      <Journal />
      <Window id="mylife" title="05 / My life">
        <article className="reading">
          <h2>From Santa Ana to San Francisco</h2>
          {story.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </article>
      </Window>
      <div className="desktop">
        <Window id="resume" title="06 / Career">
          <h2><Briefcase size={18} /> Software engineering</h2>
          <p>Computer Science at Cal Poly, San Luis Obispo. Concentration in Artificial Intelligence and Machine Learning.</p>
          <p className="muted">Python · JavaScript · TypeScript · React · Node.js · CSS</p>
          {links.resumeUrl && <a className="btn" href={links.resumeUrl}>Résumé (PDF)</a>}
        </Window>
        <Window id="contact" title="07 / Contact">
          <h2><Mail size={18} /> Say hello</h2>
          <p><a href={`mailto:${links.email}`}>{links.email}</a></p>
          <div className="hero-actions">
            <a className="btn" href={links.github}>GitHub ↗</a>
            <a className="btn" href={links.linkedin}>LinkedIn ↗</a>
          </div>
        </Window>
      </div>
    </>
  );
}
