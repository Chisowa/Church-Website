import Seo from "@/components/Seo";

const Services = () => {
  const services = [
    { title: "Sunday Worship", time: "9:00 AM & 11:00 AM", location: "Main Sanctuary" },
    { title: "Midweek Prayer", time: "Wednesdays, 7:00 PM", location: "Chapel" },
    { title: "Youth Gathering", time: "Fridays, 6:00 PM", location: "Family Center" },
  ];

  return (
    <main className="container py-12">
      <Seo
        title="Services | Grace Community Church"
        description="Join us weekly for worship services, prayer, and community gatherings."
        canonicalPath="/services"
      />
      <h1 className="text-3xl font-bold">Worship Services & Gatherings</h1>
      <p className="mt-2 text-muted-foreground">You're invited! Here's when and where we meet.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.title} className="rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-elegant">
            <h3 className="text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{s.time}</p>
            <p className="mt-1 text-sm text-muted-foreground">{s.location}</p>
          </article>
        ))}
      </div>
      <section className="mt-10 rounded-xl border bg-card p-6">
        <h2 className="text-xl font-semibold">Location</h2>
        <p className="mt-2 text-sm text-muted-foreground">123 Hope Street, Your City</p>
      </section>
    </main>
  );
};

export default Services;
