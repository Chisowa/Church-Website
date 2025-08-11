import Seo from "@/components/Seo";
import heroImage from "@/assets/hero-church.jpg";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Seo
        title="Grace Community Church | Welcome"
        description="A warm, welcoming church family in your neighborhood. Join us this Sunday for worship, community, and hope."
        canonicalPath="/"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Organization',
          name: 'Grace Community Church',
          url: window.location.origin,
          sameAs: ['https://facebook.com', 'https://instagram.com', 'https://youtube.com'],
        }}
      />
      
      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt="Sunlight through stained glass in a welcoming church sanctuary"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/40" />
          </div>
          <div className="relative container flex min-h-[70vh] flex-col items-start justify-center py-24">
            <p className="animate-fade-in text-sm uppercase tracking-wider text-muted-foreground">Welcome to</p>
            <h1 className="mt-2 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">
              Grace Community Church
            </h1>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              We are a family of faith learning to love God, love people, and bring hope to our city.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" className="rounded-lg">
                <Link to="/services">Plan a Visit</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-lg">
                <Link to="/about">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="container py-16">
          <div className="grid gap-6 md:grid-cols-3">
            <article className="rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-elegant">
              <h3 className="text-lg font-semibold">About Us</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Discover our story, mission, and vision.
              </p>
              <Link className="story-link mt-4 inline-block" to="/about">Read our story</Link>
            </article>
            <article className="rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-elegant">
              <h3 className="text-lg font-semibold">Our Services</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Join us weekly for worship and community.
              </p>
              <Link className="story-link mt-4 inline-block" to="/services">See times & location</Link>
            </article>
            <article className="rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-elegant">
              <h3 className="text-lg font-semibold">Upcoming Events</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Engage with our church family throughout the week.
              </p>
              <Link className="story-link mt-4 inline-block" to="/events">Explore events</Link>
            </article>
          </div>
        </section>
      </main>
      
    </div>
  );
};

export default Index;
