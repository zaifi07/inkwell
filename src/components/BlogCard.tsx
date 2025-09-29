import { format } from "date-fns";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string | null;
  author_name: string;
  publish_date: string;
}

interface BlogCardProps {
  post: BlogPost;
}

export const BlogCard = ({ post }: BlogCardProps) => {
  return (
    <Link to={`/blog/${post.slug}`}>
      <Card className="h-full transition-all duration-300 hover:shadow-elegant hover:-translate-y-1 bg-gradient-card border-0 shadow-card">
        <CardHeader className="pb-4">
          <h2 className="text-xl font-semibold line-clamp-2 hover:text-primary transition-colors">
            {post.title}
          </h2>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <User className="h-3 w-3" />
              <span>{post.author_name}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-3 w-3" />
              <span>{format(new Date(post.publish_date), "MMM d, yyyy")}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {post.excerpt && (
            <p className="text-muted-foreground line-clamp-3 leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </CardContent>
      </Card>
    </Link>
  );
};