"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import PostCard from "@/components/PostCards";
import { useAuth } from "@/context/AuthContext";

interface Post {
  id: number;
  title: string;
  content: string;
  featured_image_url_full: string | null;
  user_id: string; 
  user: {
    id: string;
    name: string;
  };
}

const ManageBlogPage = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPosts = async () => {
      if (!user) return;

      try {
        const token = localStorage.getItem("token");
        const res = await fetch("https://test.blockfuselabs.com/api/posts", {
          headers: { Authorization: `Bearer ${token}` },
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Failed to fetch posts");

        const myPosts = (data.data || data).filter(
          (post: Post) => post.user.name === user.name
        );
        setPosts(myPosts);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [user]);

  if (!user)
    return (
      <p className="text-red-500">
        You must be logged in to manage your blog posts.
      </p>
    );

  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div>
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Manage Blog</h2>
        <Link
          href="/create-post"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          + New Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <p className="mt-4">You haven't created any posts yet.</p>
      ) : (
        <div className="grid py-4 gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ManageBlogPage;
