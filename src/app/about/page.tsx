
import { Building, Users, Target } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          About Exclusiv Car
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          We are more than just a car rental service. We are your partners in adventure, providing premium vehicles and seamless experiences to help you explore the world.
        </p>
      </header>

      <section className="grid md:grid-cols-3 gap-8 text-center mb-20">
        <div className="flex flex-col items-center p-6 border rounded-lg bg-card">
          <Building className="h-12 w-12 text-primary mb-4" />
          <h3 className="text-xl font-semibold">Our Mission</h3>
          <p className="text-muted-foreground mt-2">To revolutionize the car rental industry by combining cutting-edge technology with unparalleled customer service and a fleet of exceptional vehicles.</p>
        </div>
        <div className="flex flex-col items-center p-6 border rounded-lg bg-card">
          <Users className="h-12 w-12 text-primary mb-4" />
          <h3 className="text-xl font-semibold">Our Team</h3>
          <p className="text-muted-foreground mt-2">A passionate group of car enthusiasts, tech innovators, and customer service experts dedicated to making your journey unforgettable.</p>
        </div>
        <div className="flex flex-col items-center p-6 border rounded-lg bg-card">
          <Target className="h-12 w-12 text-primary mb-4" />
          <h3 className="text-xl font-semibold">Our Vision</h3>
          <p className="text-muted-foreground mt-2">To be the world's most trusted and exciting car rental platform, empowering people to drive their dreams, one journey at a time.</p>
        </div>
      </section>

      <section className="text-center">
        <h2 className="text-3xl font-bold tracking-tight">Ready to start your adventure?</h2>
        <p className="mt-4 text-muted-foreground">Browse our fleet and find the perfect car for your next trip.</p>
        <a href="/#car-filters" className="mt-6 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary hover:bg-primary/90">
          Browse Cars
        </a>
      </section>
    </div>
  );
}
