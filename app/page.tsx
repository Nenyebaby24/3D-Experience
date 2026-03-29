import Scene from "@/app/components/Scene";
import Overlay from "@/app/components/Overlay";

export default function Home() {
  return (
    <main>
      {/* Fixed 3D Scene */}
      <div className="canvas-container">
        <Scene />
      </div>

      {/* Scroll Sections */}
      <section className="section one">
        <Overlay />
      </section>

      <section className="section section-two">
        <h2>Zoom Into Experience</h2>
      </section>

      <section className="section section-three">
        <h2>Explore Interaction</h2>
      </section>

      <section className="section section-four">
        <h2>Get Started</h2>
      </section>
    </main>
  );
}
