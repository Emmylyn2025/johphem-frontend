// interface Project {
//     id: number;
//     title: string;
//     location: string;
//     scope: string;
//     timeline: string;
//     services: string;
//     challenges: string;
//     tags: string[];
// }

// const projects: Project[] = [
//     {
//         id: 1,
//         title: 'High-Rise Residential Apartments',
//         location: 'Lagos, Nigeria',
//         scope: 'Design and construction of multi-storey residential building with modern amenities.',
//         timeline: '18 months',
//         services: 'Structural design, building construction, project supervision',
//         challenges: 'Complex foundation on challenging soil; delivered stable high-rise structure.',
//         tags: ['Residential', 'Structural Design'],
//     },
//     {
//         id: 2,
//         title: 'Telecom Infrastructure Sites',
//         location: 'Multiple locations across Nigeria',
//         scope: 'Construction of telecom tower bases and supporting infrastructure.',
//         timeline: '6–12 months per site',
//         services: 'Foundation works, structural assessment, construction management',
//         challenges: 'Remote site logistics; ensured structural integrity for heavy equipment.',
//         tags: ['Telecom', 'Foundation'],
//     },
//     {
//         id: 3,
//         title: 'Sports Complex',
//         location: 'Abuja, Nigeria',
//         scope: 'Design and construction of a community sports facility including pitch and spectator areas.',
//         timeline: '14 months',
//         services: 'Construction management, structural design, drainage systems',
//         challenges: 'Large-span roofing design; effective stormwater management.',
//         tags: ['Sports', 'Drainage'],
//     },
//     {
//         id: 4,
//         title: 'Warehouse Foundation',
//         location: 'Port Harcourt, Nigeria',
//         scope: 'Design and construction of heavy-duty warehouse foundation including pile caps.',
//         timeline: '8 months',
//         services: 'Structural engineering, foundation works, quality control',
//         challenges: 'Heavy load requirements; deep foundation solution for soft soil.',
//         tags: ['Industrial', 'Pile Caps'],
//     },
//     {
//         id: 5,
//         title: 'Church Auditorium',
//         location: 'Enugu, Nigeria',
//         scope: 'Construction of a large-capacity church auditorium with modern acoustics and seating.',
//         timeline: '16 months',
//         services: 'Building construction, structural design, project supervision',
//         challenges: 'Large open-span design; acoustic and ventilation integration.',
//         tags: ['Institutional', 'Design'],
//     },
//     {
//         id: 6,
//         title: 'Road Construction',
//         location: 'Ogun State, Nigeria',
//         scope: 'Construction of urban road including drainage and pavement works.',
//         timeline: '12 months',
//         services: 'Road construction, drainage systems, quality assurance',
//         challenges: 'Poor soil stabilization; implemented proper drainage to prevent flooding.',
//         tags: ['Infrastructure', 'Roads'],
//     },
// ];

// export default function Projects() {
//     return (
//         <>
//             {/* Page Header */}
//             <header className="page-header">
//                 <span className="eyebrow">Our Track Record</span>
//                 <h1>Projects We're Proud Of</h1>
//                 <p>
//                     A selection of work across residential, infrastructure,
//                     telecom, and institutional sectors.
//                 </p>
//             </header>

//             {/* Projects Content */}
//             <section id="projects">
//                 <div className="cards">
//                     {projects.map((project) => (
//                         <div className="project-card" key={project.id}>

//                             <div className="img-placeholder">
//                                 [Project Image]
//                             </div>

//                             <div className="content">
//                                 <h4>{project.title}</h4>
//                                 <p><strong>Location:</strong> {project.location}</p>
//                                 <p><strong>Scope:</strong> {project.scope}</p>
//                                 <p><strong>Timeline:</strong> {project.timeline}</p>
//                                 <p><strong>Services:</strong> {project.services}</p>
//                                 <p><strong>Challenges Solved:</strong> {project.challenges}</p>

//                                 <div>
//                                     {project.tags.map((tag) => (
//                                         <span className="tag" key={tag}>{tag}</span>
//                                     ))}
//                                 </div>
//                             </div>

//                         </div>
//                     ))}
//                 </div>
//             </section>
//         </>
//     );
// }


import { useState, useEffect } from 'react';
import { getProjects } from '../api';

interface Project {
    id: number;
    title: string;
    location: string;
    scope: string;
    timeline: string;
    services: string;
    challenges: string;
    tags: string;
    image_path: string | null;
    is_featured: boolean;
}

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getProjects()
            .then((res) => {
                if (res.data.success) {
                    setProjects(res.data.data);
                }
            })
            .catch(() => {
                setError('Failed to load projects. Please try again.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <p style={{ padding: '40px', textAlign: 'center' }}>
                Loading projects...
            </p>
        );
    }

    if (error) {
        return (
            <p style={{ padding: '40px', textAlign: 'center', color: 'red' }}>
                {error}
            </p>
        );
    }

    return (
        <>
            {/* Page Header */}
            <header className="page-header">
                <span className="eyebrow">Our Track Record</span>
                <h1>Projects We're Proud Of</h1>
                <p>
                    A selection of work across residential, infrastructure,
                    telecom, and institutional sectors.
                </p>
            </header>

            {/* Projects Content */}
            <section id="projects">

                {projects.length === 0 ? (
                    <p style={{ textAlign: 'center' }}>
                        No projects available at the moment.
                    </p>
                ) : (
                    <div className="cards">
                        {projects.map((project) => (
                            <div className="project-card" key={project.id}>

                                {/* Image */}
                                {project.image_path ? (
                                    <img
                                        src={`http://localhost:8000/${project.image_path}`}
                                        alt={project.title}
                                        style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className="img-placeholder">
                                        [Project Image]
                                    </div>
                                )}

                                <div className="content">
                                    <h4>{project.title}</h4>
                                    <p><strong>Location:</strong> {project.location}</p>
                                    <p><strong>Scope:</strong> {project.scope}</p>
                                    <p><strong>Timeline:</strong> {project.timeline}</p>
                                    <p><strong>Services:</strong> {project.services}</p>
                                    <p><strong>Challenges Solved:</strong> {project.challenges}</p>

                                    <div>
                                        {project.tags.split(',').map((tag) => (
                                            <span className="tag" key={tag.trim()}>
                                                {tag.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                )}

            </section>
        </>
    );
}