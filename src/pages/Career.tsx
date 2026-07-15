interface JobOpening {
    id: number;
    title: string;
}

interface Program {
    id: number;
    title: string;
    description: string;
    buttonText: string;
}

const jobOpenings: JobOpening[] = [
    { id: 1, title: 'Site Engineer (Civil)' },
    { id: 2, title: 'Quantity Surveyor' },
    { id: 3, title: 'Project Manager' },
    { id: 4, title: 'Safety Officer' },
    { id: 5, title: 'Structural Draftsman' },
];

const programs: Program[] = [
    {
        id: 1,
        title: 'Graduate Training Program',
        description:
            'Our graduate program offers fresh engineering graduates hands-on experience across our project sites and design office. Duration: 12 months. Mentorship included.',
        buttonText: 'Learn More',
    },
    {
        id: 2,
        title: 'Internship Opportunities',
        description:
            'We welcome students from universities and polytechnics for industrial training (IT) and internships in engineering, project management, and quantity surveying.',
        buttonText: 'Apply for IT',
    },
    {
        id: 3,
        title: 'Apprenticeship Programs',
        description:
            'Skill-based training for artisans and technicians in masonry, carpentry, steel fixing, and equipment operation. Earn while you learn.',
        buttonText: 'Join Program',
    },
];

export default function Career() {
    return (
        <>
            {/* Page Header */}
            <header className="page-header">
                <span className="eyebrow">Join The Team</span>
                <h1>Careers at Johphem Associates</h1>
                <p>
                    Join a team that builds Nigeria. We invest in people
                    through training, mentorship, and career growth.
                </p>
            </header>

            {/* Careers Content */}
            <section id="careers">
                <div className="cards">

                    {/* Current Job Openings */}
                    <div className="card">
                        <h4>Current Job Openings</h4>
                        <ul style={{ marginLeft: '20px', marginTop: '10px' }}>
                            {jobOpenings.map((job) => (
                                <li key={job.id}>{job.title}</li>
                            ))}
                        </ul>
                        <p style={{ marginTop: '15px' }}>
                            <a href="/contact" className="btn btn-primary">
                                Apply Now
                            </a>
                        </p>
                    </div>

                    {/* Programs */}
                    {programs.map((program) => (
                        <div className="card" key={program.id}>
                            <h4>{program.title}</h4>
                            <p>{program.description}</p>
                            <p style={{ marginTop: '15px' }}>
                                <a href="/contact" className="btn btn-primary">
                                    {program.buttonText}
                                </a>
                            </p>
                        </div>
                    ))}

                </div>
            </section>
        </>
    );
}