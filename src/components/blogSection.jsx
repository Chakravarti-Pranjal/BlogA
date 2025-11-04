import { blogPosts } from "../constants/blogData";
import BlogCard from "./BlogCard";

const BlogSection = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Blog Section */}
      <section
        id="blogs"
        className="py-20 bg-linear-to-b from-muted/30 to-background"
      >
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Latest Articles
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our collection of insightful articles covering technology,
              design, and productivity
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard
                key={post.id}
                id={post.id}
                title={post.title}
                excerpt={post.excerpt}
                image={post.image}
                date={post.date}
                readTime={post.readTime}
                category={post.category}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted/50 border-t border-border py-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            © 2025 BlogA. All rights reserved. Built with ❤️ for curious minds.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BlogSection;
