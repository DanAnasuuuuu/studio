import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight, Cpu, Cloud, Code, BarChart } from 'lucide-react';

const services = [
  {
    icon: <Cpu className="h-10 w-10 text-accent" />,
    title: 'AI & Machine Learning',
    description: 'Harness the power of AI to drive innovation and efficiency in your business.',
  },
  {
    icon: <Code className="h-10 w-10 text-accent" />,
    title: 'Custom Software Development',
    description: 'Bespoke software solutions tailored to your unique business needs and goals.',
  },
  {
    icon: <Cloud className="h-10 w-10 text-accent" />,
    title: 'Cloud Solutions',
    description: 'Scalable and secure cloud infrastructure to support your growth.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-accent" />,
    title: 'Data Analytics',
    description: 'Turn your data into actionable insights with our advanced analytics services.',
  },
];

const testimonials = [
    {
        name: 'Kwame Nkrumah',
        title: 'CEO, Future Ventures',
        avatar: 'https://placehold.co/100x100.png',
        dataAiHint: 'man portrait',
        quote: "Afrikode's team delivered a product that exceeded our expectations. Their dedication to quality and innovation is unmatched in the region."
    },
    {
        name: 'Amina Adebayo',
        title: 'CTO, Tech Innovators',
        avatar: 'https://placehold.co/100x100.png',
        dataAiHint: 'woman portrait',
        quote: 'Working with Afrikode felt like a true partnership. They are not just vendors; they are collaborators who are invested in your success.'
    }
];


export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-secondary">
        <div className="absolute inset-0 opacity-10">
          <Image src="https://placehold.co/1920x1080.png" data-ai-hint="abstract tech" alt="Abstract background" layout="fill" objectFit="cover" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-primary tracking-tight">
            Building Africa's Digital Future, One Line of Code at a Time.
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-foreground">
            Afrikode Tech Solutions is at the forefront of technological innovation, providing world-class software solutions to empower businesses across Africa.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Button asChild size="lg" className="font-headline">
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-headline text-primary border-primary hover:bg-primary/10">
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Services</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground">We offer a comprehensive suite of technology services to help you achieve your goals.</p>
          </div>
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.title} className="text-center transform hover:-translate-y-2 transition-transform duration-300 shadow-lg hover:shadow-2xl">
                <CardHeader className="items-center">
                  <div className="bg-primary/10 p-4 rounded-full">
                    {service.icon}
                  </div>
                  <CardTitle className="font-headline mt-4 text-primary">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-28 bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">What Our Clients Say</h2>
          </div>
          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
                <Card key={testimonial.name} className="bg-background shadow-lg">
                    <CardContent className="pt-6">
                        <blockquote className="text-lg text-foreground italic">"{testimonial.quote}"</blockquote>
                        <div className="mt-6 flex items-center">
                            <Avatar>
                                <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint={testimonial.dataAiHint} />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="ml-4">
                                <p className="font-headline font-semibold text-primary">{testimonial.name}</p>
                                <p className="text-sm text-foreground/80">{testimonial.title}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-12 text-center shadow-2xl">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Ready to start your project?</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg">Let's work together to build something amazing. Contact us to discuss your ideas.</p>
            <Button asChild size="lg" className="mt-8 font-headline bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/contact">
                Contact Us <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
