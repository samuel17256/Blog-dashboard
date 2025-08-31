"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  content: string;
  feature_image: string | null;
  status: string; // e.g., 'draft' or 'published'
}

export default function ManageBlog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://test.blockfuselabs.com/api/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.data || data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Blog</h2>
        <Link
          href="/create-post"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + New Post
        </Link>
      </div>

      {loading ? (
        <p>Loading posts...</p>
      ) : posts.length === 0 ? (
        <p>No posts yet. Click "New Post" to get started.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white p-4 rounded-2xl shadow">
              {post.feature_image && (
                <img
                  src={post.feature_image}
                  alt={post.title}
                  className="w-full h-40 object-cover rounded-lg mb-2"
                />
              )}
              <h3 className="text-lg font-semibold mb-1">{post.title}</h3>
              <p className="text-gray-600 mb-2">
                {post.content.slice(0, 80)}...
              </p>
              <p className="text-sm text-gray-500 mb-2">Status: {post.status}</p>
              <div className="flex gap-2">
                <Link
                  href={`/edit-post/${post.id}`}
                  className="text-blue-600 hover:underline text-sm"
                >
                  Edit
                </Link>
                <button
                  className="text-red-600 hover:underline text-sm"
                  onClick={() => {
                    if (confirm("Are you sure you want to delete this post?")) {
                      fetch(`https://test.blockfuselabs.com/api/posts/${post.id}`, {
                        method: "DELETE",
                      }).then(() => setPosts(posts.filter(p => p.id !== post.id)));
                    }
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
