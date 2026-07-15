interface HealthCard {
    id: number;
    title: string;
    description: string;
}

const healthCards: HealthCard[] = [
    {
        id: 1,
        title: 'Safety Policy',
        description:
            'Every worker returns home safe. We enforce strict site safety rules, provide PPE, conduct regular safety briefings, and investigate all incidents to prevent recurrence. Safety is everyone\'s responsibility.',
    },
    {
        id: 2,
        title: 'Quality Assurance',
        description:
            'We implement quality assurance at every project stage from material selection to final handover. Our QA system ensures compliance with Nigerian building codes and international best practices.',
    },
    {
        id: 3,
        title: 'Quality Control',
        description:
            'On-site testing, material inspection, and workmanship checks are routine. We document every quality check to ensure transparency and accountability throughout the project lifecycle.',
    },
    {
        id: 4,
        title: 'Environmental Standards',
        description:
            'We minimize environmental impact through proper waste management, erosion control, and sustainable construction practices. We comply with all relevant environmental regulations in Nigeria.',
    },
];

export default function Health() {
    return (
        <>
            {/* Page Header */}
            <header className="page-header">
                <span className="eyebrow">Zero Harm</span>
                <h1>Health, Safety &amp; Quality</h1>
                <p>
                    We are committed to protecting our people, our clients,
                    and the environment on every site.
                </p>
            </header>

            {/* Health & Safety Content */}
            <section id="safety">
                <div className="cards">
                    {healthCards.map((item) => (
                        <div className="card" key={item.id}>
                            <h4>{item.title}</h4>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </section>
        </>
    );
}