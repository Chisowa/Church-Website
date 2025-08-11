import Seo from "@/components/Seo";

const Events = () => {
  const events = [
    {
      title: "Community Outreach Day",
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 22).toISOString(),
      description: "Join us as we serve our neighborhood with practical help.",
      location: "Church Parking Lot",
    },
    {
      title: "Family Picnic",
      date: new Date(new Date().getFullYear(), new Date().getMonth(), 28).toISOString(),
      description: "Bring a dish to share and enjoy time together!",
      location: "Riverside Park",
    },
    {
      title: "Worship & Prayer Night",
      date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5).toISOString(),
      description: "An evening dedicated to worship and prayer.",
      location: "Main Sanctuary",
    },
  ];

  const jsonLd = events.map((e) => ({
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: e.title,
    startDate: e.date,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location: {
      '@type': 'Place',
      name: e.location,
      address: '123 Hope Street, Your City',
    },
    organizer: {
      '@type': 'Organization',
      name: 'Grace Community Church',
      url: window.location.origin,
    },
  }));

  return (
    <main className="container py-12">
      <Seo
        title="Events | Grace Community Church"
        description="See what's happening at Grace Community Church this month."
        canonicalPath="/events"
        jsonLd={jsonLd}
      />
      <h1 className="text-3xl font-bold">Upcoming Events</h1>
      <p className="mt-2 text-muted-foreground">Mark your calendar and get involved!</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((e) => {
          const d = new Date(e.date);
          const day = d.getDate();
          const month = d.toLocaleString(undefined, { month: 'short' });
          return (
            <article key={e.title} className="rounded-xl border bg-card p-6 shadow-sm transition hover:shadow-elegant">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 flex-col items-center justify-center rounded-lg border bg-secondary">
                  <span className="text-xs uppercase text-muted-foreground">{month}</span>
                  <span className="text-lg font-semibold">{day}</span>
                </div>
                <div>
                  <h3 className="font-semibold">{e.title}</h3>
                  <p className="text-sm text-muted-foreground">{e.location}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{e.description}</p>
            </article>
          );
        })}
      </div>
    </main>
  );
};

export default Events;
