"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { generateBoardMemberBio } from '@/ai/flows/generate-board-member-bio';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import Image from 'next/image';

const formSchema = z.object({
    name: z.string().min(2, { message: "Name must be at least 2 characters." }),
    position: z.string().min(5, { message: "Position must be at least 5 characters." }),
    photo: z.any().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function BioGenerator() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    const [generatedBio, setGeneratedBio] = useState('');
    const [photoPreview, setPhotoPreview] = useState<string | null>(null);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            position: "",
        },
    });

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPhotoPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        } else {
            setPhotoPreview(null);
        }
    };

    const onSubmit = async (values: FormValues) => {
        setIsLoading(true);
        setGeneratedBio('');
        try {
            const input = {
                name: values.name,
                position: values.position,
                photoDataUri: photoPreview ?? undefined,
            };
            
            const result = await generateBoardMemberBio(input);
            setGeneratedBio(result.bio);

            toast({
                title: "Bio Generated Successfully!",
                description: "The AI has crafted a new biography.",
            });

        } catch (error) {
            console.error("Error generating bio:", error);
            toast({
                title: "Error",
                description: "Failed to generate biography. Please try again.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Full Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Ada Lovelace" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="position"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Position</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Chief Innovation Officer" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                    <FormField
                        control={form.control}
                        name="photo"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Photo (Optional)</FormLabel>
                                <FormControl>
                                    <Input type="file" accept="image/*" onChange={(e) => {
                                        field.onChange(e.target.files);
                                        handlePhotoChange(e);
                                    }} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {photoPreview && (
                        <div className="w-32 h-32 relative rounded-md overflow-hidden border">
                           <Image src={photoPreview} alt="Photo preview" layout="fill" objectFit="cover" />
                        </div>
                    )}
                    
                    <Button type="submit" size="lg" disabled={isLoading} className="w-full font-headline bg-accent text-accent-foreground hover:bg-accent/90">
                        {isLoading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Generating...
                            </>
                        ) : (
                            <>
                                <Sparkles className="mr-2 h-4 w-4" />
                                Generate Bio
                            </>
                        )}
                    </Button>
                </form>
            </Form>

            {generatedBio && (
                <Card className="mt-8 bg-secondary">
                    <CardHeader>
                        <CardTitle className="font-headline text-primary flex items-center gap-2">
                            <Sparkles className="text-accent" />
                            Generated Biography
                        </CardTitle>
                        <CardDescription>Review the AI-generated biography below. You can copy and use it as needed.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            readOnly
                            value={generatedBio}
                            className="w-full h-48 text-base bg-background"
                        />
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
