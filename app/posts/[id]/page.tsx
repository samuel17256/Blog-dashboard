"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

interface Post {
  id: number;
  title: string;
  content: string;
  featured_image_url_full: string | null;
  created_at: string;
  user: {
    name: string;
  };
}

export default function PostDetails() {
  const { id } = useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://test.blockfuselabs.com/api/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data.data || data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading)
    return <p className="text-gray-500 text-center">Loading post...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;
  if (!post) return <p>Post not found</p>;

  return (
    <div className="max-w-3xl mx-auto space-y-6 mt-10">
      {post.featured_image_url_full && (
        <img
          src={post.featured_image_url_full}
          alt={post.title}
          className="w-full h-70 object-cover rounded-lg"
        />
      )}
      <h1 className="text-3xl font-bold">{post.title}</h1>
      <p className="text-gray-700 whitespace-pre-line">{post.content}</p>
      <p className="text-gray-500 text-sm">
        Published on: {new Date(post.created_at).toLocaleDateString()}
      </p>
      <p className="text-gray-500 text-sm">Author: {post.user.name}</p>
    </div>
  );
}
