import { useEffect } from "react";

interface SeoProps {
  title: string;
  description?: string;
  canonicalPath?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
}

const Seo = ({ title, description, canonicalPath = "/", jsonLd }: SeoProps) => {
  useEffect(() => {
    // Title
    document.title = title;

    // Description
    let desc = document.querySelector('meta[name="description"]');
    if (!desc) {
      desc = document.createElement('meta');
      desc.setAttribute('name', 'description');
      document.head.appendChild(desc);
    }
    if (description) desc.setAttribute('content', description);

    // Canonical
    const href = `${window.location.origin}${canonicalPath}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', href);

    // JSON-LD
    // Remove previous ld+json nodes we added
    document.querySelectorAll('script[data-owned="seo-jsonld"]').forEach(n => n.remove());
    if (jsonLd) {
      const node = document.createElement('script');
      node.type = 'application/ld+json';
      node.setAttribute('data-owned', 'seo-jsonld');
      node.text = JSON.stringify(jsonLd);
      document.head.appendChild(node);
    }
  }, [title, description, canonicalPath, JSON.stringify(jsonLd)]);

  return null;
};

export default Seo;
