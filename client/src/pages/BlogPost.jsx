import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SEOMeta from '../components/common/SEOMeta';
import blogService from '../services/blogService';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPost = async () => {
      try {
        const response = await blogService.getPostBySlug(slug);
        setPost(response);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || 'Unable to load the blog post.');
      } finally {
        setLoading(false);
      }
    };

    loadPost();
  }, [slug]);

  if (loading) {
    return (
      <main className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          <p className="text-zinc-600">Loading blog post...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="px-6 py-16 sm:px-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-black/10 bg-white p-10 shadow-sm text-center">
          <h1 className="text-3xl font-display font-semibold text-primary">Blog post not found</h1>
          <p className="mt-4 text-zinc-600">{error}</p>
          <Link to="/blog" className="btn-primary mt-6 inline-flex">
            Back to blog
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="px-6 py-16 sm:px-12">
      <SEOMeta
        title={`${post?.title || 'Blog Post'} | Ummah Sunnah`}
        description={post?.excerpt || 'Read this thoughtful article from Ummah Sunnah.'}
      />
      <div className="mx-auto max-w-5xl space-y-10">
        <article className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          {post.coverImage && (
            <img src={post.coverImage} alt={post.title} loading="lazy" className="w-full rounded-3xl object-cover" />
          )}
          <div className="mt-8">
            <p className="text-sm uppercase tracking-[0.3em] text-secondary">{post.categories?.join(', ') || 'Uncategorized'}</p>
            <h1 className="mt-3 text-4xl font-display font-semibold text-primary">{post.title}</h1>
            <p className="mt-4 text-zinc-600">By {post.author} · {new Date(post.createdAt).toLocaleDateString()}</p>
          </div>
          <div className="mt-8 space-y-6 text-zinc-700 leading-8" dangerouslySetInnerHTML={{ __html: post.content }} />
        </article>
        <div>
          <Link to="/blog" className="text-secondary font-semibold">
            ← Back to blog
          </Link>
        </div>
      </div>
    </main>
  );
}
