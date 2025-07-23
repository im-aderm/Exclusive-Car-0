import Link from "next/link";
import { getSortedPostsData } from "@/lib/posts";
import { format } from "date-fns";

export default function BlogPage() {
  const allPostsData = getSortedPostsData();

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          The Exclusiv Car Blog
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Insights, tips, and stories for the modern driver.
        </p>
      </header>

      <div className="max-w-3xl mx-auto space-y-8">
        {allPostsData.map(({ id, date, title, author }) => (
          <article key={id}>
            <h2 className="text-2xl font-bold hover:text-primary">
              <Link href={`/blog/${id}`}>{title}</Link>
            </h2>
            <div className="text-sm text-muted-foreground mt-2">
              <span>{author}</span> &middot;{" "}
              <span>{format(new Date(date), "PPP")}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
