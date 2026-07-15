
import { useState } from 'react';
import { sendContactMessage } from '../api';

interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

interface FormErrors {
    name?: string[];
    email?: string[];
    subject?: string[];
    message?: string[];
}

interface FormResponse {
    type: 'success' | 'error';
    text: string;
}

export default function Contact() {
    const [form, setForm] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: '',
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [response, setResponse] = useState<FormResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(false);

    function handleChange(
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ): void {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: undefined });
    }

    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ): Promise<void> {
        e.preventDefault();
        setLoading(true);
        setErrors({});
        setResponse(null);

        try {
            const res = await sendContactMessage(form);

            if (res.data.success) {
                setResponse({
                    type: 'success',
                    text: res.data.message,
                });
                setForm({ name: '', email: '', subject: '', message: '' });
            }

        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors);
                setResponse({
                    type: 'error',
                    text: err.response.data.message,
                });

            } else if (err.response?.status === 500) {
                setResponse({
                    type: 'error',
                    text: 'Something went wrong on our end. Please try again later.',
                });

            } else {
                setResponse({
                    type: 'error',
                    text: 'Unable to connect to the server. Please check your connection.',
                });
            }

        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            {/* Page Header */}
            <header className="page-header">
                <span className="eyebrow">Get In Touch</span>
                <h1>Contact Us</h1>
                <p>Let's discuss your next project. Reach out today.</p>
            </header>

            {/* Contact Content */}
            <section id="contact">
                <div className="contact-grid">

                    {/* Contact Info */}
                    <div className="contact-info">

                        <h3>Office Address</h3>
                        <p>
                            <i className="fas fa-location-dot"></i>
                            Johphem Associates Headquarters,
                            [Street Address], [City], [State], Nigeria
                        </p>

                        <h3>Phone</h3>
                        <p>
                            <a href="tel:+2348012345678">
                                <i className="fas fa-phone"></i> +234 801 234 5678
                            </a>
                        </p>
                        <p>
                            <a href="tel:+2348012345679">
                                <i className="fas fa-phone"></i> +234 801 234 5679
                            </a>
                        </p>

                        <h3>Email</h3>
                        <p>
                            <a href="mailto:info@johphemassociates.com">
                                <i className="fas fa-envelope"></i> info@johphemassociates.com
                            </a>
                        </p>
                        <p>
                            <a href="mailto:projects@johphemassociates.com">
                                <i className="fas fa-envelope"></i> projects@johphemassociates.com
                            </a>
                        </p>

                        <h3>WhatsApp</h3>
                        <p>
                            <a
                                href="https://wa.me/2348012345678"
                                target="_blank"
                                rel="noreferrer"
                            >
                                <i className="fab fa-whatsapp"></i> Chat with us on WhatsApp
                            </a>
                        </p>

                        <h3>Business Hours</h3>
                        <p>
                            <i className="fas fa-clock"></i> Monday – Friday: 8:00 AM – 5:00 PM
                        </p>
                        <p>
                            <i className="fas fa-clock"></i> Saturday: 9:00 AM – 1:00 PM
                        </p>

                    </div>

                    {/* Map + Form */}
                    <div>

                        <h3>Our Location</h3>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31735.43!2d3.3792!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzEnMjcuOSJOIDPCsDIyJzQ1LjEiRQ!5e0!3m2!1sen!2sng!4v1700000000000"
                            width="100%"
                            height="250"
                            style={{ border: 0, borderRadius: '2px', marginBottom: '30px' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Johphem Associates Location"
                        ></iframe>

                        <h3>Send Us a Message</h3>

                        {/* Form Response Message */}
                        {response && (
                            <p style={{
                                color: response.type === 'success' ? 'green' : 'red',
                                marginBottom: '10px',
                                fontWeight: 500,
                            }}>
                                {response.text}
                            </p>
                        )}

                        <form onSubmit={handleSubmit}>

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                value={form.name}
                                onChange={handleChange}
                                required
                            />
                            {errors.name && (
                                <p style={{ color: 'red', fontSize: '13px' }}>
                                    {errors.name[0]}
                                </p>
                            )}

                            <input
                                type="email"
                                name="email"
                                placeholder="Your Email"
                                value={form.email}
                                onChange={handleChange}
                                required
                            />
                            {errors.email && (
                                <p style={{ color: 'red', fontSize: '13px' }}>
                                    {errors.email[0]}
                                </p>
                            )}

                            <input
                                type="text"
                                name="subject"
                                placeholder="Subject"
                                value={form.subject}
                                onChange={handleChange}
                            />

                            <textarea
                                name="message"
                                rows={5}
                                placeholder="Your Message"
                                value={form.message}
                                onChange={handleChange}
                                required
                            />
                            {errors.message && (
                                <p style={{ color: 'red', fontSize: '13px' }}>
                                    {errors.message[0]}
                                </p>
                            )}

                            <button type="submit" disabled={loading}>
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>

                        </form>
                    </div>

                </div>
            </section>
        </>
    );
}