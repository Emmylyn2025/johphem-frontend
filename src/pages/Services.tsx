import { useState, useEffect } from 'react';
import { getServices } from '../api';

interface Service {
    id: number;
    title: string;
    description: string;
    benefits: string;
    industries: string;
    related_projects: string;
}

export default function Services() {
    const [services, setServices] = useState<Service[]>([]);
    const [loading, setLoading]   = useState<boolean>(true);
    const [error, setError]       = useState<string | null>(null);

    useEffect(() => {
        getServices()
            .then((res) => {
                if (res.data.success) {
                    setServices(res.data.data);
                }
            })
            .catch(() => {
                setError('Failed to load services. Please try again.');
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <p style={{ padding: '40px', textAlign: 'center' }}>
                Loading services...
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
                <span className="eyebrow">What We Do</span>
                <h1>Engineering &amp; Construction Services</h1>
                <p>
                    End-to-end capability from design and structural engineering
                    through to construction management and delivery.
                </p>
            </header>

            {/* Services Content */}
            <section id="services">

                {services.length === 0 ? (
                    <p style={{ textAlign: 'center' }}>
                        No services available at the moment.
                    </p>
                ) : (
                    <div className="cards">
                        {services.map((service) => (
                            <div className="card" key={service.id}>
                                <h4>{service.title}</h4>
                                <p><strong>Description:</strong> {service.description}</p>
                                <p><strong>Benefits:</strong> {service.benefits}</p>
                                <p><strong>Industries:</strong> {service.industries}</p>
                                <p><strong>Related Projects:</strong> {service.related_projects}</p>
                            </div>
                        ))}
                    </div>
                )}

            </section>
        </>
    );
}