import ProjectCard from "@/components/ProjectCard.jsx";
import Navbar from "@/components/Navbar.jsx";
import Window from "@/components/Window.jsx";



const Index = () => {
  return (
    <div className="app">
        <Navbar />
        <Window id="home" title="JonFlores203" className="hero">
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
        </Window>
        
  <footer className="site">
        &mdash; dont forget to be awesome &mdash;
      </footer>
    </div>
  );
};

export default Index;
