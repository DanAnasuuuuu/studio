import { ContactForm } from '@/components/contact-form';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="flex flex-col">
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">Get in Touch</h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto">
                        We'd love to hear from you. Whether you have a question about our services, pricing, or anything else, our team is ready to answer all your questions.
                    </p>
                </div>
            </section>

            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16">
                        <div className="bg-secondary p-8 rounded-lg shadow-lg">
                            <h2 className="text-3xl font-headline font-bold text-primary mb-6">Contact Form</h2>
                            <p className="mb-8 text-foreground">Fill out the form below and we'll get back to you as soon as possible.</p>
                            <ContactForm />
                        </div>

                        <div className="space-y-8">
                            <h2 className="text-3xl font-headline font-bold text-primary">Contact Information</h2>
                            <p className="text-lg text-foreground">Find us at our office or reach out to us via phone or email.</p>
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full mt-1">
                                      <MapPin className="h-6 w-6 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-headline font-semibold text-primary">Our Office</h3>
                                        <p className="text-foreground">123 Tech Avenue, Accra, Ghana</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full mt-1">
                                        <Mail className="h-6 w-6 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-headline font-semibold text-primary">Email Us</h3>
                                        <p className="text-foreground">contact@afrikode.com</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="bg-primary/10 p-3 rounded-full mt-1">
                                        <Phone className="h-6 w-6 text-accent" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-headline font-semibold text-primary">Call Us</h3>
                                        <p className="text-foreground">+233 12 345 6789</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
