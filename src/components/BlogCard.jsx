import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/Card";

const BlogCard = ({ id, title, excerpt, image, date, readTime, category }) => {
  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-border bg-card">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-[#FA8005] text-[#FA8005]-foreground text-sm font-semibold rounded-full">
            {category}
          </span>
        </div>
      </div>

      <CardHeader>
        <h3 className="text-2xl font-bold group-hover:text-[#11C1D4] transition-colors line-clamp-2">
          {title}
        </h3>
      </CardHeader>

      <CardContent>
        <p className="text-muted-foreground line-clamp-3 leading-relaxed">
          {excerpt}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-4 border-t border-border">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{readTime}</span>
          </div>
        </div>

        <Link to={`/blog/${id}`}>
          <button
            variant="ghost"
            className="group/btn text-[#11C1D4] hover:text-[#119ad4] flex items-center cursor-pointer"
          >
            Read More
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
          </button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default BlogCard;
