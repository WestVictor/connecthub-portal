import { PublicLayout } from "@/components/layouts/PublicLayout";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const articles = [
  { slug: "invisalign-clear-aligners", title: "Invisalign Clear Aligners", desc: "Straighten your teeth discreetly with clear, removable aligners designed for your lifestyle", author: "Dr. Sarah Chen", readTime: "8 min" },
  { slug: "dental-implants-guide", title: "Complete Guide to Dental Implants", desc: "Everything you need to know about dental implants: process, costs, and recovery", author: "Dr. Michael Lee", readTime: "12 min" },
  { slug: "teeth-whitening-options", title: "Teeth Whitening Options Compared", desc: "Professional vs at-home whitening: which is right for you?", author: "Dr. Emily Park", readTime: "6 min" },
  { slug: "kids-dental-health", title: "Children's Dental Health Guide", desc: "Tips and best practices for maintaining your child's oral health from infancy to teens", author: "Dr. James Wilson", readTime: "10 min" },
  { slug: "emergency-dental-care", title: "When to Seek Emergency Dental Care", desc: "Know the signs that require immediate dental attention and what to do before reaching the dentist", author: "Dr. Lisa Thompson", readTime: "5 min" },
  { slug: "gum-disease-prevention", title: "Gum Disease: Prevention & Treatment", desc: "Understanding periodontal disease, its stages, and how to prevent it", author: "Dr. Robert Kim", readTime: "9 min" },
];

export default function BlogPage() {
  return (
    <PublicLayout>
      <div className="container py-12">
        <h1 className="font-display text-3xl font-bold mb-2">Dental Care Blog</h1>
        <p className="text-muted-foreground mb-8">Expert insights and guides for better dental health</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              to={`/blog/${article.slug}`}
              className="bg-card border rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-150 group"
            >
              <div className="h-40 bg-gradient-to-br from-action/10 to-primary/5 flex items-center justify-center">
                <span className="font-display font-bold text-action/30 text-4xl">DF</span>
              </div>
              <div className="p-5">
                <h3 className="font-display font-semibold group-hover:text-action transition-colors">{article.title}</h3>
                <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{article.desc}</p>
                <div className="flex items-center justify-between mt-4">
                  <p className="text-xs text-muted-foreground">{article.author} • {article.readTime}</p>
                  <ArrowRight className="h-4 w-4 text-action opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}
