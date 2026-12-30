import { useEffect } from "react";
import { HashRouter, Link, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Window from "./components/Window";
import Index from "./pages/Index";
import { blogs } from "./data/blogs";
import { projects } from "./data/projects";
import { links } from "./data/links";

function Archive() {
  const { pathname, hash } = useLocation();
  const entries = [...blogs, ...projects].filter(entry => entry.pagelink);

  useEffect(() => {
    document.title = pathname === "/" ? links.name :
      (entries.find(entry => entry.pagelink === pathname)?.title ?? "Page missing") + " | " + links.name;
    const section = document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Index />} />
          {entries.map(entry => (
            <Route key={entry.pagelink} path={entry.pagelink} element={
              <Window title={entry.pagelink.slice(1)}>
                <article className="reading">
                  <h1>{entry.title}</h1>
                  {entry.body.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  {entry.gitlink && <p><a href={entry.gitlink}>View on GitHub ↗</a></p>}
                  <Link className="btn" to={"/#" + entry.pagelink.split("/")[1]}>← Back to {entry.pagelink.split("/")[1]}</Link>
                </article>
              </Window>
            } />
          ))}
          <Route path="*" element={<Window title="404"><h1>Page missing</h1><Link to="/">Back home</Link></Window>} />
        </Routes>
      </main>
      <footer className="site">Don’t forget to be awesome · <Link to="/#home">Back to top ↑</Link></footer>
    </div>
  );
}

export default function App() {
  return <HashRouter><Archive /></HashRouter>;
}
