import { Link } from 'react-router-dom';

export default function Home(){
    return (
        <>
            {/* Hero */}
            <header className="hero">
                <div className="blueprint-grid"></div>
                <div className="crop crop-tl"></div>
                <div className="crop crop-tr"></div>
                <div className="crop crop-bl"></div>
                <div className="crop crop-br"></div>

                <div className="hero-inner">
                    <p className="hero-eyebrow">Civil Engineering &amp; Construction — Nigeria</p>
                    <h1>We build what<br />this country<br />stands on.</h1>
                    <p className="hero-sub">
                        From foundations to finished structures — residential, infrastructure,
                        and industrial projects engineered for the long term.
                    </p>
                    <div className="hero-actions">
                        <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
                        <Link to="/projects" className="btn btn-ghost">
                            View Our Work <i className="fas fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>

                <div className="hero-specs">
                    <div className="spec">
                        <span className="spec-num">20+</span>
                        <span className="spec-label">Years Active</span>
                    </div>
                    <div className="spec">
                        <span className="spec-num">120+</span>
                        <span className="spec-label">Projects Delivered</span>
                    </div>
                    <div className="spec">
                        <span className="spec-num">6</span>
                        <span className="spec-label">States Covered</span>
                    </div>
                    <div className="spec">
                        <span className="spec-num">0</span>
                        <span className="spec-label">Compromise on Safety</span>
                    </div>
                </div>
            </header>

            {/* Why Choose Us */}
            <section className="why">
                <div className="section-head">
                    <span className="eyebrow"> Why Johphem</span>
                    <h2>Built on Standards, Not Shortcuts</h2>
                </div>

                <div className="why-grid">
                    <div className="why-card">
                        <span className="why-index">01</span>
                        <i className="fas fa-drafting-compass why-icon"></i>
                        <h4>Decades of Experience</h4>
                        <p>Hands-on expertise in construction, engineering, and project management across diverse sectors in Nigeria.</p>
                    </div>
                    <div className="why-card">
                        <span className="why-index">02</span>
                        <i className="fas fa-shield-halved why-icon"></i>
                        <h4>Quality You Can Trust</h4>
                        <p>Projects delivered on time, within budget, and to the highest standards of safety and craftsmanship.</p>
                    </div>
                    <div className="why-card">
                        <span className="why-index">03</span>
                        <i className="fas fa-city why-icon"></i>
                        <h4>Major Projects Delivered</h4>
                        <p>From high-rise apartments to road construction, telecom infrastructure to church auditoriums.</p>
                    </div>
                    <div className="why-card">
                        <span className="why-index">04</span>
                        <i className="fas fa-handshake why-icon"></i>
                        <h4>Client-Focused Approach</h4>
                        <p>We listen, plan carefully, and keep you informed every step of the way. Your satisfaction is our priority.</p>
                    </div>
                </div>
            </section>

            {/* CTA Strip */}
            <section className="cta-strip">
                <div className="cta-strip-inner">
                    <div>
                        <h3>Have a project in mind?</h3>
                        <p>Tell us what you're building — we'll tell you how to build it right.</p>
                    </div>
                    <Link to="/contact" className="btn btn-primary">Start a Conversation</Link>
                </div>
            </section>
        </>
    );
}