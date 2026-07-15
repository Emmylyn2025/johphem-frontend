// import React, { useState, useEffect } from 'react';
// import { getTeam } from '../api';

// interface TeamMember {
//     id: number;
//     name: string;
//     role: string;
//     qualifications: string;
//     experience: string;
// }

//const teamMembers: TeamMember[] = [
    // {
    //     id: 1,
    //     name: 'Engr. (name of Engineer)',
    //     role: 'Managing Director / CEO',
    //     qualifications: 'M.Sc. Civil Engineering, COREN Registered',
    //     experience: '20+ years in construction and project management',
    // },
    // {
    //     id: 2,
    //     name: 'Engr. (name of Engineer)',
    //     role: 'Head of Structural Engineering',
    //     qualifications: 'B.Eng. Structural Engineering, COREN, MNSE',
    //     experience: '15+ years in structural design and assessment',
    // },
    // {
    //     id: 3,
    //     name: 'Engr. (name of Engineer)',
    //     role: 'Project Director',
    //     qualifications: 'B.Eng. Civil Engineering, PMP Certified',
    //     experience: '12+ years managing large-scale construction projects',
    // },
    // {
    //     id: 4,
    //     name: 'Engr. (name of Engineer)',
    //     role: 'Head of Safety & Quality',
    //     qualifications: 'NEBOSH Certified, ISO 9001 Lead Auditor',
    //     experience: '10+ years in construction safety and quality control',
    // },
//];

// export default function Team() {

//   const [team, setTeam] = useState<TeamMember[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     getTeam()
//       .then((res) => {
//         if (res.data.success) {
//           setTeam(res.data.data);
//         }
//       })
//       .catch(() => {
//         setError('Failed to load team members. Please try again.');
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);

//   if (loading) {
//     return (
//       <p style={{ padding: '40px', textAlign: 'center' }}>
//         Loading team members...
//       </p>
//     );
//   }

//   if (error) {
//     return (
//       <p style={{ padding: '40px', textAlign: 'center', color: 'red' }}>
//         {error}
//       </p>
//     );
//   }

//     return (
//         <>
//             {/* Page Header */}
//             <header className="page-header">
//                 <span className="eyebrow">The People Behind The Work</span>
//                 <h1>Our Leadership Team</h1>
//                 <p>
//                     Meet the experienced professionals
//                     behind Johphem Associates.
//                 </p>
//             </header>

//             {/* Team Content */}
//             <section id="team">
//                 <div className="cards">
//                     {team.map((member) => (
//                         <div className="team-member card" key={member.id}>

//                             <div className="avatar">
//                                 [Photo]
//                             </div>

//                             <h4>{member.name}</h4>
//                             <p><strong>{member.role}</strong></p>
//                             <p>{member.qualifications}</p>
//                             <p>{member.experience}</p>

//                         </div>
//                     ))}
//                 </div>
//             </section>
//         </>
//     );
// }


import { useState, useEffect } from 'react';
import { getTeam } from '../api';

interface TeamMember {
    id: number;
    name: string;
    role: string;
    qualifications: string;
    experience: string;
    photo_path: string | null;
    display_order: number;
}

export default function Team() {
    const [team, setTeam] = useState<TeamMember[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        getTeam()
            .then((res) => {
                if (res.data.success) {
                    setTeam(res.data.data);
                }
            })
            .catch(() => {
                setError('Failed to load team members. Please try again.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <p style={{ padding: '40px', textAlign: 'center' }}>
                Loading team members...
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
                <span className="eyebrow">The People Behind The Work</span>
                <h1>Our Leadership Team</h1>
                <p>
                    Meet the experienced professionals
                    behind Johphem Associates.
                </p>
            </header>

            {/* Team Content */}
            <section id="team">

                {team.length === 0 ? (
                    <p style={{ textAlign: 'center' }}>
                        No team members available at the moment.
                    </p>
                ) : (
                    <div className="cards">
                        {team.map((member) => (
                            <div className="team-member card" key={member.id}>

                                {/* Photo or Placeholder */}
                                {member.photo_path ? (
                                    <img
                                        src={`http://localhost:8000/${member.photo_path}`}
                                        alt={member.name}
                                        className="avatar"
                                        style={{ objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className="avatar">
                                        [Photo]
                                    </div>
                                )}

                                <h4>{member.name}</h4>
                                <p><strong>{member.role}</strong></p>
                                <p>{member.qualifications}</p>
                                <p>{member.experience}</p>

                            </div>
                        ))}
                    </div>
                )}

            </section>
        </>
    );
}