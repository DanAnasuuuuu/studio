import Image from 'next/image';
import { BioGenerator } from '@/components/bio-generator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const boardMembers = [
    {
        name: 'Ngozi Okonjo-Iweala',
        position: 'Chairwoman of the Board',
        image: 'https://placehold.co/400x400.png',
        dataAiHint: 'woman portrait',
        bio: 'A global finance expert and economist, Ngozi brings a wealth of experience in economic policy and international development. Her strategic vision is instrumental in guiding Afrikode\'s mission to drive technological innovation across Africa. She is a staunch advocate for sustainable growth and digital inclusion.'
    },
    {
        name: 'Tidjane Thiam',
        position: 'Lead Independent Director',
        image: 'https://placehold.co/400x400.png',
        dataAiHint: 'man portrait',
        bio: 'With a distinguished career in global finance and insurance, Tidjane provides invaluable oversight and governance. His expertise in risk management and corporate strategy strengthens Afrikode\'s operational excellence and long-term stability, ensuring we are well-positioned for future growth.'
    },
    {
        name: 'Strive Masiyiwa',
        position: 'Technology & Innovation Committee Chair',
        image: 'https://placehold.co/400x400.png',
        dataAiHint: 'man portrait',
        bio: 'A titan of African telecommunications and technology, Strive champions our commitment to cutting-edge innovation. His entrepreneurial spirit and deep understanding of the African tech landscape inspire our team to push the boundaries of what is possible, creating impactful solutions for the continent.'
    },
];

export default function BoardPage() {
    return (
        <div className="flex flex-col">
            <section className="bg-primary text-primary-foreground py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">Board of Directors</h1>
                    <p className="mt-4 text-lg max-w-3xl mx-auto">
                        Meet the visionaries guiding Afrikode towards a prosperous digital future for Africa.
                    </p>
                </div>
            </section>
            
            <section className="py-20 md:py-28">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-3 gap-12">
                        {boardMembers.map((member) => (
                            <Card key={member.name} className="flex flex-col shadow-lg hover:shadow-2xl transition-shadow duration-300">
                                <CardHeader className="items-center text-center">
                                    <div className="relative h-48 w-48 rounded-full overflow-hidden shadow-lg border-4 border-accent">
                                        <Image src={member.image} data-ai-hint={member.dataAiHint} alt={member.name} layout="fill" objectFit="cover" />
                                    </div>
                                    <CardTitle className="font-headline mt-4 text-2xl text-primary">{member.name}</CardTitle>
                                    <p className="text-accent font-semibold">{member.position}</p>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-foreground text-center">{member.bio}</p>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </section>

            <Separator className="my-12 container" />

            <section className="py-20 md:py-28 bg-secondary">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold text-primary">AI-Powered Bio Generator</h2>
                        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground">
                            Use our internal tool to generate compelling biographies for new board members. Provide a name, position, and an optional photo.
                        </p>
                    </div>
                    <div className="mt-12 max-w-4xl mx-auto">
                        <Card className="p-8 shadow-xl">
                            <BioGenerator />
                        </Card>
                    </div>
                </div>
            </section>
        </div>
    );
}
