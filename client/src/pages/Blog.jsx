import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEOMeta from '../components/common/SEOMeta';
import blogService from '../services/blogService';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await blogService.getPosts();
        setPosts(response);
      } catch (err) {
        setError(err?.response?.data?.message || err.message || 'Unable to load blog posts.');
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  return (
    <main className="px-6 py-16 sm:px-12">
      <SEOMeta
        title="Blog | Ummah Sunnah"
        description="Read Islamic articles, spiritual guides, and meaningful lifestyle content from Ummah Sunnah."
      />
      <div className="mx-auto max-w-7xl space-y-10">
        <div className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
          <h1 className="text-4xl font-display font-semibold text-primary">Our Blog</h1>
          <p className="mt-4 text-zinc-600">Read the latest spiritual guides, product stories, and lifestyle tips.</p>
        </div>

        {loading ? (
          <div className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
            <p className="text-zinc-600">Loading blog posts...</p>
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-red-50 p-10 shadow-sm">
            <p className="text-red-700">{error}</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="rounded-3xl border border-black/10 bg-white p-10 shadow-sm">
            <p className="text-zinc-600">No blog posts published yet.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {posts.map((post) => (
              <article key={post._id || post.id} className="group overflow-hidden rounded-3xl border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="h-60 overflow-hidden bg-zinc-100">
                  {post.coverImage ? (
                    <img src={post.coverImage} alt={post.title} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  ) : (
                    <div className="flex h-full items-center justify-center text-zinc-400">No image</div>
                  )}
                </div>
                <div className="p-8">
                  <p className="text-sm uppercase tracking-[0.3em] text-secondary">{post.categories?.[0] || 'Uncategorized'}</p>
                  <h2 className="mt-3 text-2xl font-semibold text-zinc-900">{post.title}</h2>
                  <p className="mt-4 text-zinc-600">{post.excerpt || post.content.slice(0, 120) + '...'}</p>
                  <Link to={`/blog/${post.slug}`} className="mt-6 inline-flex text-sm font-semibold text-secondary">
                    Read more →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
