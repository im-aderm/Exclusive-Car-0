import { getPostData, getAllPostIds } from '@/lib/posts';
import { notFound } from 'next/navigation';
import { format } from 'date-fns';
import { Calendar, User } from 'lucide-react';

export async function generateStaticParams() {
  const paths = getAllPostIds();
  return paths.map(p => ({ slug: p.params.slug }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const postData = await getPostData(params.slug);

  if (!postData) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-3xl">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl mb-4">
          {postData.title}
        </h1>
        <div className="flex justify-center items-center gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{postData.author}</span>
            </div>
            <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <time dateTime={postData.date}>{format(new Date(postData.date), 'PPP')}</time>
            </div>
        </div>
      </header>
      
      <div
        className="prose dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
      />
    </article>
  );
}
