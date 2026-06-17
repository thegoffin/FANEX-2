import { ArrowRight, Box, Mail, MapPin, Phone, ShieldCheck, UsersRound, MessageCircle, CalendarDays } from "lucide-react";

const phone = "+1 916 510-9762";

function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className={small ? "logo small" : "logo"}>
      <span className="f">F</span><span className="anex">ANEX</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="topbar">
        <div className="wrap nav">
          <Logo />
          <nav>
            <a className="active">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About Us</a>
            <a>Reviews</a>
            <a>Resources⌄</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="quoteBtn" href="#quote">Get My Quote</a>
        </div>
      </header>

      <section className="hero">
        <div className="wrap heroGrid">
          <div className="heroText">
            <h1>Premium Moving<br />Services Across<br />California</h1>
            <div className="shortLine" />
            <p>Professional local and long-distance moving services designed for homeowners who value reliability, protection, and peace of mind.</p>
            <div className="heroActions">
              <a className="quoteBtn wide" href="#quote">Get My Quote <ArrowRight size={19}/></a>
              <a className="phoneHero" href="tel:+19165109762">
                <Phone size={30}/>
                <span><b>Call Us Now</b><strong>{phone}</strong></span>
              </a>
            </div>
          </div>
          <div className="heroImage" />
        </div>
      </section>

      <section className="trust">
        <div className="wrap trustGrid">
          <div><ShieldCheck/><span><b>Licensed & Insured</b><p>Your move is protected every step of the way.</p></span></div>
          <div><UsersRound/><span><b>Experienced Crews</b><p>Trained professionals who care about the details.</p></span></div>
          <div><Box/><span><b>Premium Protection</b><p>High-quality materials and care for your belongings.</p></span></div>
          <div><MapPin/><span><b>Local & Long Distance</b><p>Serving all of California and beyond.</p></span></div>
        </div>
      </section>

      <section id="quote" className="wrap quotePanel">
        <div className="quoteIntro">
          <span className="redLabel">Get Started</span>
          <h2>Request Your<br/>Moving Quote</h2>
          <p>Tell us about your move and we'll provide a personalized estimate.</p>
          <a className="callBox" href="tel:+19165109762">
            <span className="circle"><Phone size={23}/></span>
            <span><b>Talk to a Moving Expert</b><strong>{phone}</strong><small>Available 7 Days a Week</small></span>
          </a>
        </div>
        <form className="leadForm">
          <input placeholder="Full Name" />
          <input placeholder="Phone Number" />
          <input placeholder="Email Address" />
          <input placeholder="Move Date" />
          <input placeholder="Moving From" />
          <input placeholder="Moving To" />
          <select defaultValue=""><option value="" disabled>Move Size</option><option>Studio / 1 Bedroom</option><option>2 Bedroom</option><option>3 Bedroom</option><option>4+ Bedroom</option></select>
          <textarea placeholder="Additional Notes" />
          <button type="button" className="quoteBtn formBtn">Get My Quote <ArrowRight size={19}/></button>
        </form>
      </section>

      <section id="services" className="wrap services">
        <div className="servicesIntro">
          <span className="redLabel">Services</span>
          <h2>Moving Solutions<br/>Built Around You</h2>
          <p>From small moves to full-scale relocations, we provide the expertise and care you can count on.</p>
          <a className="outlineBtn">View All Services <ArrowRight size={17}/></a>
        </div>
        {[
          ["Residential Moving", "Careful handling for homes, apartments, and estates.", "/residential.png"],
          ["Long Distance Moving", "Reliable relocations across California and nationwide.", "/long-distance.png"],
          ["Packing Services", "Professional packing with premium materials.", "/packing.png"],
          ["Storage Solutions", "Secure storage for short or long-term needs.", "/storage.png"]
        ].map(([title, text, image]) => (
          <article className="serviceCard" key={title}>
            <img src={image} alt="" />
            <div><h3>{title}</h3><p>{text}</p><span>→</span></div>
          </article>
        ))}
      </section>

      <section id="about" className="wrap why">
        <img className="movers" src="/movers.png" alt="FANEX moving crew" />
        <div className="whyText">
          <span className="redLabel">Why FANEX</span>
          <h2>A Better Moving Experience</h2>
          <p>We combine professional service, modern equipment, and attention to detail to make every move smooth and stress-free.</p>
          <div className="whyItems">
            <div><ShieldCheck/><b>Protection First</b><p>We treat your belongings like our own.</p></div>
            <div><CalendarDays/><b>On-Time, Every Time</b><p>Punctual crews and efficient moves.</p></div>
            <div><MessageCircle/><b>Clear Communication</b><p>From quote to delivery, we keep you informed.</p></div>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="wrap footGrid">
          <div><Logo small/><p>Premium moving services across California. Professional crews. Premium care. A better moving experience.</p><div className="socials">f &nbsp; ◎ &nbsp; G</div></div>
          <div><h4>Services</h4><a>Residential Moving</a><a>Long Distance Moving</a><a>Packing Services</a><a>Storage Solutions</a></div>
          <div><h4>Company</h4><a>About Us</a><a>Reviews</a><a>Resources</a><a>Contact Us</a></div>
          <div><h4>Contact</h4><p><Phone size={14}/> {phone}</p><p><Mail size={14}/> info@fanexmoving.com</p><p><MapPin size={14}/> Sacramento, CA<br/>Serving All California</p></div>
          <div className="license"><ShieldCheck/><h4>Licensed & Insured</h4><p>USDOT 1234567<br/>MC 1234567</p></div>
        </div>
      </footer>
    </main>
  );
}
