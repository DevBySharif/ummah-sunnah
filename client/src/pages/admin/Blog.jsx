import { useEffect, useState } from 'react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import ImageUpload from '../../components/common/ImageUpload';
import blogService from '../../services/blogService';

const defaultForm = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  coverImage: '',
  author: '',
  categories: '',
  published: false,
};

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  const [form, setForm] = useState(defaultForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await blogService.getAdminPosts();
        setPosts(response);
      } catch (err) {
        setMessage(err?.response?.data?.message || err.message || 'Unable to load blog posts.');
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
  }, []);

  const resetForm = () => {
    setSelectedPost(null);
    setForm(defaultForm);
    setMessage('');
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleEdit = (post) => {
    setSelectedPost(post);
    setForm({
      title: post.title || '',
      slug: post.slug || '',
      excerpt: post.excerpt || '',
      content: post.content || '',
      coverImage: post.coverImage || '',
      author: post.author || '',
      categories: post.categories?.join(', ') || '',
      published: post.published || false,
    });
    setMessage('');
  };

  const handleDelete = async (id) => {
    setSaving(true);
    try {
      await blogService.deletePost(id);
      setPosts((prev) => prev.filter((post) => post._id !== id));
      resetForm();
      setMessage('Blog post deleted successfully.');
    } catch (err) {
      setMessage(err?.response?.data?.message || err.message || 'Unable to delete blog post.');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setSaving(true);

    const payload = {
      title: form.title,
      slug: form.slug,
      excerpt: form.excerpt,
      content: form.content,
      coverImage: form.coverImage,
      author: form.author,
      categories: form.categories.split(',').map((item) => item.trim()).filter(Boolean),
      published: form.published,
    };

    try {
      let post;
      if (selectedPost) {
        post = await blogService.updatePost(selectedPost._id, payload);
        setPosts((prev) => prev.map((item) => (item._id === post._id ? post : item)));
      } else {
        post = await blogService.createPost(payload);
        setPosts((prev) => [post, ...prev]);
      }

      setMessage('Blog post saved successfully.');
      resetForm();
    } catch (err) {
      setMessage(err?.response?.data?.message || err.message || 'Unable to save blog post.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="px-6 py-16 sm:px-12">
      <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="space-y-8">
          <div className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-display font-semibold text-primary">Blog CMS</h1>
            <p className="mt-2 text-zinc-600">Create and manage articles for your public blog.</p>
          </div>

          <div className="grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-zinc-900">Create / edit post</h2>
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 lg:grid-cols-2">
                  <input
                    value={form.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    placeholder="Title"
                    className="rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                  />
                  <input
                    value={form.slug}
                    onChange={(e) => handleChange('slug', e.target.value)}
                    placeholder="Slug (e.g. islamic-habits)"
                    className="rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                  />
                </div>
                <ImageUpload value={form.coverImage} onChange={(value) => handleChange('coverImage', value)} />
                {form.coverImage && (
                  <div className="overflow-hidden rounded-3xl border border-zinc-200">
                    <img src={form.coverImage} alt="Cover preview" className="h-40 w-full object-cover" />
                  </div>
                )}
                <div className="grid gap-4 lg:grid-cols-2">
                  <input
                    value={form.author}
                    onChange={(e) => handleChange('author', e.target.value)}
                    placeholder="Author"
                    className="rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                  />
                  <input
                    value={form.categories}
                    onChange={(e) => handleChange('categories', e.target.value)}
                    placeholder="Categories (comma separated)"
                    className="rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                  />
                </div>
                <textarea
                  value={form.excerpt}
                  onChange={(e) => handleChange('excerpt', e.target.value)}
                  placeholder="Excerpt"
                  rows={3}
                  className="w-full rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                />
                <textarea
                  value={form.content}
                  onChange={(e) => handleChange('content', e.target.value)}
                  placeholder="Content (HTML supported)"
                  rows={8}
                  className="w-full rounded-3xl border border-zinc-200 px-4 py-3 outline-none"
                />
                <div className="flex items-center gap-4">
                  <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
                    <input
                      type="checkbox"
                      checked={form.published}
                      onChange={(e) => handleChange('published', e.target.checked)}
                      className="h-4 w-4 rounded border-zinc-300 text-secondary focus:ring-secondary"
                    />
                    Publish now
                  </label>
                </div>
                {message && <p className="text-sm text-secondary">{message}</p>}
                <div className="flex flex-wrap gap-3">
                  <button type="submit" disabled={saving} className="rounded-3xl bg-secondary px-6 py-3 text-white transition hover:bg-secondary/90 disabled:cursor-not-allowed disabled:bg-zinc-300">
                    {selectedPost ? 'Update post' : 'Create post'}
                  </button>
                  <button type="button" onClick={resetForm} className="rounded-3xl border border-zinc-300 px-6 py-3 text-zinc-700">
                    Clear form
                  </button>
                </div>
              </form>
            </section>

            <section className="rounded-3xl border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold text-zinc-900">Published posts</h2>
              {loading ? (
                <p className="mt-4 text-zinc-600">Loading posts...</p>
              ) : posts.length === 0 ? (
                <p className="mt-4 text-zinc-600">No posts available.</p>
              ) : (
                <div className="mt-6 space-y-4">
                  {posts.map((post) => (
                    <div key={post._id} className="rounded-3xl border border-zinc-200 p-4">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-zinc-900">{post.title}</h3>
                          <p className="text-sm text-zinc-500">{post.slug}</p>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={() => handleEdit(post)} className="rounded-full border border-secondary px-4 py-2 text-sm font-semibold text-secondary">
                            Edit
                          </button>
                          <button onClick={() => handleDelete(post._id)} className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600">
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
