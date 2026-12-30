import { Link } from "react-router-dom";
import { Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
      <Link className="nav-brand" to="/#home"><Terminal size={17} /> JonFlores203</Link>
      <div className="nav-links">
        <Link to="/#photography">Photos</Link>
        <Link to="/#projects">Projects</Link>
        <Link to="/#blogs">Journal</Link>
        <Link to="/#mylife">My life</Link>
        <Link to="/#resume">Career</Link>
        <Link to="/#contact">Contact</Link>
      </div>
    </nav>
  );
}
