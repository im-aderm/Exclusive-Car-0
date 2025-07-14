
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "Top 5 Scenic Drives to Take This Summer",
      description: "Discover breathtaking landscapes and unforgettable roads. We've curated the best routes for your next adventure.",
      image: "https://placehold.co/600x400.png",
      hint: "scenic mountain road",
      date: "August 15, 2024",
      author: "Alex Johnson",
    },
    {
      id: 2,
      title: "Choosing the Right Rental Car for Your Family Vacation",
      description: "From SUVs to minivans, we break down the best options to ensure your family travels in comfort and style.",
      image: "https://placehold.co/600x400.png",
      hint: "family loading car",
      date: "August 10, 2024",
      author: "Maria Garcia",
    },
    {
      id: 3,
      title: "The Ultimate Guide to Electric Vehicle Rentals",
      description: "Everything you need to know about renting an EV, from charging to getting the most out of your eco-friendly ride.",
      image: "https://placehold.co/600x400.png",
      hint: "electric car charging",
      date: "August 5, 2024",
      author: "Sam Lee",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          The AutoPilot Blog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Insights, tips, and stories for the modern driver.
        </p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post) => (
          <Card key={post.id} className="flex flex-col overflow-hidden">
            <CardHeader className="p-0">
              <div className="aspect-video relative">
                <Image src={post.image} alt={post.title} fill className="object-cover" data-ai-hint={post.hint} />
              </div>
            </CardHeader>
            <CardContent className="flex-grow pt-6">
              <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
              <CardDescription>{post.description}</CardDescription>
            </CardContent>
            <CardFooter className="flex justify-between items-center text-sm text-muted-foreground">
              <span>{post.date}</span>
              <Button asChild variant="link">
                <Link href="#">Read More</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
