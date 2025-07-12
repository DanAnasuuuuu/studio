import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Target, Eye, Gem, Users } from 'lucide-react';

const values = [
    {
        icon: <Target className="h-10 w-10 text-accent" />,
        title: 'Innovation',
        description: 'We are driven by a passion for innovation, constantly exploring new technologies to solve complex problems.'
    },
    {
        icon: <Gem className="h-10 w-10 text-accent" />,
        title: 'Integrity',
        description: 'We operate with the highest level of integrity, ensuring transparency and trust with our clients and partners.'
    },
    {
        icon: <Users className="h-10 w-10 text-accent" />,
        title: 'Community',
        description: 'We are committed to building a strong tech community, fostering collaboration and growth across Africa.'
    },
    {
        icon: <Eye className="h-10 w-10 text-accent" />,
        title: 'Vision',
        description: "Our vision is to empower African businesses through technology, driving economic growth and social progress."
    }
];

const teamMembers = [
  { name: 'Dr. Evelyn Mensah', role: 'Founder & CEO', image: 'https://placehold.co/400x400.png', dataAiHint: 'woman portrait' },
  { name: 'Samuel Osei', role: 'Chief Technology Officer', image: 'https://placehold.co/400x400.png', dataAiHint: 'man portrait' },
  { name: 'Adama Diop', role: 'Head of Product', image: 'https://placehold.co/400x400.png', dataAiHint: 'woman portrait' },
  { name: 'Femi Adekunle', role: 'Lead AI Engineer', image: 'https://placehold.co/400x400.png', dataAiHint: 'man portrait' },
]

export default function AboutPage() {
    return (
        <div className="flex flex-col">
            {/* Page Header */}
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">About Afrikode</h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto">
                        We are a team of passionate innovators dedicated to leveraging technology to build a brighter future for Africa.
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Story</h2>
                            <p className="mt-6 text-lg text-foreground">
                                Founded in 2020, Afrikode Tech Solutions was born from a desire to bridge the technology gap and empower African businesses to compete on a global scale. We started as a small team with a big dream: to become a leading force for technological advancement on the continent.
                            </p>
                            <p className="mt-4 text-lg text-foreground">
                                Today, we have grown into a diverse team of experts, delivering cutting-edge solutions to clients across various industries. Our journey is a testament to our commitment to excellence and our unwavering belief in Africa's potential.
                            </p>
                        </div>
                        <div className="rounded-lg overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-300">
                           <Image src="https://placehold.co/600x400.png" data-ai-hint="team working" alt="Team working at Afrikode" width={600} height={400} className="w-full h-auto object-cover" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values Section */}
            <section className="py-20 md:py-28 bg-secondary">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Our Core Values</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground">Our values guide every decision we make and every line of code we write.</p>
                    </div>
                    <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {values.map((value) => (
                            <Card key={value.title} className="text-center bg-background shadow-lg hover:shadow-xl transition-shadow duration-300">
                                <CardHeader className="items-center">
                                    <div className="bg-primary/10 p-4 rounded-full">
                                        {value.icon}
                                    </div>
                                    <CardTitle className="font-headline mt-4 text-primary">{value.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-foreground">{value.description}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            {/* Meet the Team Section */}
            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">Meet Our Leadership</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground">The driving force behind our innovation and success.</p>
                    </div>
                    <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        {teamMembers.map((member) => (
                            <div key={member.name} className="text-center">
                                <div className="relative h-64 w-64 mx-auto rounded-full overflow-hidden shadow-lg transform hover:scale-105 transition-transform duration-300">
                                    <Image src={member.image} data-ai-hint={member.dataAiHint} alt={member.name} layout="fill" objectFit="cover" />
                                </div>
                                <h3 className="mt-6 text-xl font-headline font-bold text-primary">{member.name}</h3>
                                <p className="text-accent font-semibold">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
