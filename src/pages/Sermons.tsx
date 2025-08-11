import Seo from "@/components/Seo";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const Sermons = () => {
  const videos = [
    { title: "Finding Hope in Uncertain Times", url: "https://www.youtube.com/embed/ysz5S6PUM-U" },
    { title: "Living a Life of Purpose", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
  ];

  return (
    <main className="container py-12">
      <Seo
        title="Sermons | Grace Community Church"
        description="Watch recent sermons and be encouraged by God's Word."
        canonicalPath="/sermons"
      />
      <h1 className="text-3xl font-bold">Sermons</h1>
      <p className="mt-2 text-muted-foreground">Catch up on recent messages and share with a friend.</p>
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {videos.map((v) => (
          <article key={v.title} className="rounded-xl border bg-card p-4 shadow-sm">
            <AspectRatio ratio={16 / 9}>
              <iframe
                className="h-full w-full rounded-md"
                src={v.url}
                title={v.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </AspectRatio>
            <h3 className="mt-4 font-semibold">{v.title}</h3>
          </article>
        ))}
      </div>
    </main>
  );
};

export default Sermons;
