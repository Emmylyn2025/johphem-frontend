export default function About() {
    return (
        <>
            {/* Page Header */}
            <header className="page-header">
                <span className="eyebrow">About Johphem</span>
                <h1>Two Decades of Building With Integrity</h1>
                <p>
                    From a small construction firm to a name trusted across Nigeria's
                    residential, commercial, and infrastructure sectors.
                </p>
            </header>

            {/* About Content */}
            <section id="about">

                <h3>Company History</h3>
                <p>
                    Johphem Associates was founded with a vision to transform Nigeria's
                    built environment. Over the years, we have grown from a small construction
                    firm into a medium-sized company known for reliability, quality workmanship,
                    and innovative engineering solutions. We have successfully delivered projects
                    across residential, commercial, institutional, and infrastructure sectors.
                </p>

                <h3>Mission &amp; Vision</h3>
                <div className="cards">
                    <div className="card">
                        <h4>Our Mission</h4>
                        <p>
                            To deliver exceptional construction and engineering services that meet
                            international standards while contributing to Nigeria's infrastructural
                            growth and development.
                        </p>
                    </div>
                    <div className="card">
                        <h4>Our Vision</h4>
                        <p>
                            To be one of Nigeria's most respected construction and engineering firms,
                            recognized for quality, safety, innovation, and client satisfaction.
                        </p>
                    </div>
                </div>

                <h3>Leadership</h3>
                <p>
                    Our leadership team comprises seasoned professionals with extensive experience
                    in civil engineering, structural design, project management, and business
                    administration. They guide the company with integrity, strategic vision,
                    and a commitment to excellence.
                </p>

                <h3>Company Values</h3>
                <div className="cards">
                    <div className="card">
                        <h4>Integrity</h4>
                        <p>We do what we say. Honesty and transparency guide every project we undertake.</p>
                    </div>
                    <div className="card">
                        <h4>Excellence</h4>
                        <p>We never settle for less than the best. Quality is non negotiable.</p>
                    </div>
                    <div className="card">
                        <h4>Innovation</h4>
                        <p>
                            We embrace modern techniques and creative solutions to solve
                            complex engineering challenges.
                        </p>
                    </div>
                    <div className="card">
                        <h4>Teamwork</h4>
                        <p>
                            We believe in collaboration with our clients, partners,
                            and within our own team.
                        </p>
                    </div>
                </div>

                <h3>Safety Culture</h3>
                <p>
                    Safety is at the heart of everything we do. We maintain strict safety
                    protocols on every site, provide regular training for our workers, and
                    are committed to a "zero harm" policy. Every team member understands
                    that safety comes first.
                </p>

            </section>
        </>
    );
}