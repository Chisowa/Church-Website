import Seo from "@/components/Seo";

const About = () => {
  return (
    <main className="container py-12">
      <Seo
        title="About Grace Community Church"
        description="Learn about the history, mission, and vision of Grace Community Church."
        canonicalPath="/about"
      />
      <h1 className="text-3xl font-bold">About Grace Community Church</h1>
      <section className="mt-8 grid gap-8 md:grid-cols-3">
        <article className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-semibold">Our History</h2>
            <p className="mt-2 text-muted-foreground">
              Founded with a heart to serve our city, Grace Community Church has
              grown into a welcoming family of believers. Through seasons of joy
              and challenge, God has been faithful to guide and sustain us.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Our Mission</h2>
            <p className="mt-2 text-muted-foreground">
              To love God wholeheartedly, love our neighbors sacrificially, and
              share the hope of Jesus in all we do.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Our Vision</h2>
            <p className="mt-2 text-muted-foreground">
              A church where every person can belong, grow, and live on mission,
              bringing light to our community and beyond.
            </p>
          </div>
        </article>
        <aside className="rounded-xl border bg-card p-6 shadow-sm">
          <h3 className="font-semibold">What We Value</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>Authentic worship and prayer</li>
            <li>Biblical teaching</li>
            <li>Community and hospitality</li>
            <li>Compassionate service</li>
          </ul>
        </aside>
      </section>
    </main>
  );
};

export default About;
