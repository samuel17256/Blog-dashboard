"use client";

import PostCard from "@/components/PostCards";
import { useEffect, useState } from "react";
import Link from "next/link";

interface Post {
  id: number;
  title: string;
  content: string;
  featured_image_url_full: null | string;
}

export default function Posts() {
  const [posts, setPosts] = useState<Post[]>([]);
   const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://test.blockfuselabs.com/api/posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data.data || data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (error) return <div className="text-red-500">Error: {error}</div>;
  if (loading) return <p>Loading posts...</p>;

  return (
    <div>
      <div className="grid py-4 gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
