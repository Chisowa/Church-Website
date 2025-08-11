import Seo from "@/components/Seo";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Contact = () => {
  const [loading, setLoading] = useState(false);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    toast.success(`Thanks, ${name || "friend"}! We'll be in touch soon.`);
    form.reset();
    setLoading(false);
  };

  return (
    <main className="container py-12">
      <Seo
        title="Contact | Grace Community Church"
        description="Have a question or prayer request? Send us a message and find our location on the map."
        canonicalPath="/contact"
      />
      <h1 className="text-3xl font-bold">Contact Us</h1>
      <p className="mt-2 text-muted-foreground">We'd love to hear from you.</p>

      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <form className="space-y-4 rounded-xl border bg-card p-6 shadow-sm" onSubmit={onSubmit}>
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" name="name" placeholder="Your full name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" placeholder="you@example.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" placeholder="How can we help?" rows={5} required />
          </div>
          <Button type="submit" disabled={loading} className="rounded-lg">
            {loading ? "Sending..." : "Send Message"}
          </Button>
        </form>

        <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
          <iframe
            title="Church location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3021.442818245116!2d-73.97762242359586!3d40.75846567138737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855d463c8a5%3A0x7f3c7b7a0cb6a11e!2sSt.%20Patrick's%20Cathedral!5e0!3m2!1sen!2sus!4v1712260000000!5m2!1sen!2sus"
            width="100%"
            height="450"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </main>
  );
};

export default Contact;
