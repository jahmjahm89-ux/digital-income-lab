import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const categories = [
  { number: "01", title: "AI & Automation", text: "Tools that help simplify repetitive work and make room for better ideas." },
  { number: "02", title: "Freelancing", text: "Resources for building skills, finding clients, and working independently." },
  { number: "03", title: "Work-from-Home", text: "Practical tools and equipment for a more productive workspace." },
  { number: "04", title: "Digital Products", text: "Templates, learning resources, and products for your digital journey." },
];

const products = [
  { tag: "AI & PRODUCTIVITY", name: "AI writing assistant", desc: "Explore tools for brainstorming, drafting, and polishing everyday content.", label: "Explore tool", initials: "AI" },
  { tag: "FREELANCING", name: "Freelancer starter kit", desc: "A collection of practical resources to help organize your freelance workflow.", label: "View resource", initials: "FK" },
  { tag: "WORKSPACE", name: "Productivity essentials", desc: "Discover useful tools for creating a focused and efficient work setup.", label: "See recommendations", initials: "PE" },
];

function App() {
  return (
    <>
      <div className="announcement">Ideas, tools, and resources for your digital journey <span>→</span></div>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Digital Income Lab home">
          <span className="brand-mark">D<span>·</span>L</span>
          <span className="brand-name">DIGITAL <b>INCOME LAB</b><small>TOOLS FOR THE DIGITAL AGE</small></span>
        </a>
        <nav>
          <a href="#home">Home</a><a href="#categories">Categories</a><a href="#reviews">Reviews</a><a href="#learn">Learning Hub</a><a href="#about">About</a>
        </nav>
        <a className="header-cta" href="#products">Explore tools <span>↗</span></a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><i></i> YOUR DIGITAL RESOURCE DESTINATION</p>
            <h1>Build smarter.<br /><em>Work better.</em><br />Grow digitally.</h1>
            <p className="hero-text">Discover thoughtfully selected tools, AI solutions, and freelancing resources to help you make informed decisions and move forward with confidence.</p>
            <div className="hero-actions"><a className="button button-gold" href="#products">Explore resources <span>↗</span></a><a className="text-link" href="#learn">Start learning <span>→</span></a></div>
            <div className="hero-note"><span className="note-line"></span> Practical insights. Clear recommendations. Smarter choices.</div>
          </div>
          <div className="hero-art" aria-label="Abstract premium digital technology illustration">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="art-card card-back"><span>IDEAS INTO ACTION</span><b>01 / 04</b></div>
            <div className="art-main-card"><div className="art-top"><span>THE DIGITAL EDGE</span><span>EST. 2026</span></div><div className="art-monogram">D<span>·</span>L</div><div className="art-rule"></div><p>Make your next<br />move a smarter one.</p><div className="art-bottom"><span>LEARN · EXPLORE · GROW</span><span>↗</span></div></div>
            <div className="floating-badge"><span>✦</span> Curated resources</div>
            <div className="art-caption">A clearer path through the digital landscape.</div>
          </div>
        </section>

        <section className="trust-strip"><div><strong>Curated</strong><span>Useful resources</span></div><div><strong>Independent</strong><span>Clear perspectives</span></div><div><strong>Practical</strong><span>Learning that helps</span></div><div><strong>Transparent</strong><span>Honest disclosures</span></div></section>

        <section className="section categories-section" id="categories">
          <div className="section-heading"><div><p className="eyebrow">EXPLORE BY INTEREST</p><h2>Find the right tools<br /><em>for your next step.</em></h2></div><p className="section-intro">Whether you're starting out or refining your workflow, explore resources designed to support the way you work.</p></div>
          <div className="category-grid">{categories.map(c => <a className="category-card" href="#products" key={c.number}><span className="category-number">{c.number}</span><div><h3>{c.title}</h3><p>{c.text}</p></div><span className="arrow">↗</span></a>)}</div>
        </section>

        <section className="featured" id="products">
          <div className="featured-head"><div><p className="eyebrow">THE RESOURCE EDIT</p><h2>Worth a closer look.</h2></div><a className="text-link dark-link" href="#newsletter">Get new picks <span>→</span></a></div>
          <div className="product-grid">{products.map((p, i) => <article className="product-card" key={p.name}><div className={`product-visual visual-${i}`}><span className="visual-label">{p.tag}</span><b>{p.initials}</b><span className="visual-index">DIL / 0{i+1}</span></div><div className="product-info"><p className="eyebrow">{p.tag}</p><h3>{p.name}</h3><p>{p.desc}</p><a href="#contact">{p.label} <span>↗</span></a></div></article>)}</div>
          <p className="placeholder-note">Product listings are starter examples. We'll replace them with real products, verified details, and your approved affiliate links before launch.</p>
        </section>

        <section className="review-band" id="reviews"><div><p className="eyebrow">MAKE INFORMED DECISIONS</p><h2>Not just what to buy.<br /><em>Why it may matter.</em></h2></div><p>Our goal is to make digital tools easier to understand. Reviews and comparisons will highlight useful features, limitations, pricing considerations, and who each option may suit.</p><a className="button button-outline" href="#newsletter">Get the latest insights <span>↗</span></a></section>

        <section className="section learn-section" id="learn"><div className="learn-copy"><p className="eyebrow">THE LEARNING HUB</p><h2>Small steps.<br /><em>Stronger skills.</em></h2><p>Explore practical guides on freelancing, virtual assistance, AI tools, and building a more productive digital workflow.</p><a className="text-link dark-link" href="#newsletter">Explore learning resources <span>→</span></a></div><div className="learn-list"><a href="#newsletter"><span>01</span><b>Getting started with freelancing</b><i>↗</i></a><a href="#newsletter"><span>02</span><b>Useful AI tools for everyday work</b><i>↗</i></a><a href="#newsletter"><span>03</span><b>Building your virtual assistant toolkit</b><i>↗</i></a></div></section>

        <section className="newsletter" id="newsletter"><div><p className="eyebrow">THE DIGITAL INCOME LETTER</p><h2>Make your inbox<br /><em>a little smarter.</em></h2><p>Get practical guides, useful tools, and fresh resources. No noise—just ideas worth exploring.</p></div><form onSubmit={e => { e.preventDefault(); alert("Newsletter signup will be connected before launch. Thanks for your interest!"); }}><label htmlFor="email">Your email address</label><div className="email-row"><input id="email" type="email" placeholder="you@example.com" required /><button type="submit">Join the list <span>→</span></button></div><small>Newsletter signup is a demo until an email service is connected.</small></form></section>
      </main>

      <footer id="about"><div className="footer-main"><a className="brand footer-brand" href="#home"><span className="brand-mark">D<span>·</span>L</span><span className="brand-name">DIGITAL <b>INCOME LAB</b><small>TOOLS FOR THE DIGITAL AGE</small></span></a><p>Helping you explore digital tools, build practical skills, and make more informed choices.</p><div className="footer-links"><a href="#products">Resources</a><a href="#reviews">Reviews</a><a href="#learn">Learning Hub</a><a href="#contact">Contact</a></div></div><div className="footer-bottom"><span>© 2026 Digital Income Lab. All rights reserved.</span><span id="contact">Affiliate disclosure: We may earn a commission from qualifying purchases, at no extra cost to you.</span></div></footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
