import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { blogPosts } from "../constants/blogData";

const BlogPost = () => {
  const { id } = useParams();
  const post = blogPosts.find((p) => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-bold mb-4">Blog post not found</h1>
          <Link to="/">
            <button
              variant="default"
              className="bg-[#11C1D4] hover:bg-[#119ad4]"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <article className="py-12">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Back Button */}
          <Link to="/">
            <button
              variant="ghost"
              className="mb-8 text-[#11C1D4] hover:text-[#119ad4] flex items-center cursor-pointer"
            >
              <ArrowLeft className="mr-2 w-4 h-4" />
              Back to Blogs
            </button>
          </Link>

          {/* Category Badge */}
          <div className="mb-6">
            <span className="px-4 py-2 bg-secondary text-secondary-foreground text-sm font-semibold rounded-full">
              {post.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8 pb-8 border-b border-border">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span className="font-medium">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
          </div>

          {/* Featured Image */}
          <div className="mb-12 rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Content */}
          <div
            className="prose prose-lg max-w-none prose-headings:font-bold prose-headings:text-foreground prose-p:text-foreground/80 prose-p:leading-relaxed prose-a:text-[#11C1D4] hover:prose-a:text-[#119ad4]"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Author Card */}
          <div className="mt-16 p-8 bg-muted/50 rounded-2xl border border-border">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-linear-to-br from-[#11C1D4] to-[#119ad4] flex items-center justify-center text-[#11C1D4]-foreground text-2xl font-bold">
                {post.author.charAt(0)}
              </div>
              <div>
                <h3 className="text-xl font-bold">{post.author}</h3>
                <p className="text-muted-foreground">
                  Content Writer & Developer
                </p>
              </div>
            </div>
            <p className="text-muted-foreground">
              Passionate about technology and sharing knowledge with the
              community. Follow for more insights on web development, design,
              and productivity.
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

export default BlogPost;
