// Top navigation. Links jump to in-page sections.
// EDIT: change brand text to your handle / system name.
export default function Navbar() {
  return (
    <nav className="nav" aria-label="Primary">
      <span className="nav-brand">My Portfolio</span>
      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#contact">Contact</a>
        <a href="#resume">Resume</a>
        <a href="#projects">Projects</a>
        <a href="#blogs">Blogs</a>
        <a href="#about">About</a>
        <a href="#mylife">My Life</a>   
        <a href="#photography">Photos</a>
        

      
      </div>
    </nav>
  );
}
