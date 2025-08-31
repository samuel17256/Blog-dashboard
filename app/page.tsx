"use client";

import { useAuth } from "../context/AuthContext";
import { useState, useEffect } from "react";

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

export default function Home() {
  const { user } = useAuth();
  const [myPosts, setMyPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchPosts = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch("https://test.blockfuselabs.com/api/posts", {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });
        const data = await res.json();

        const userPosts = (data.data || data).filter(
          (post: Post) => post.user.id === user.id
        );

        setMyPosts(userPosts);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, [user]);
  return (
    <div className="space-y-12 text-center">
      {user ? (
        <div className="bg-green-50 p-8 rounded-2xl shadow max-w-3xl mx-auto">
          <h1 className="text-3xl font-bold mb-4">Welcome , {user.name}!</h1>
          <p className="text-gray-700 mb-6">
            You are now logged in successfully. From your dashboard, you can
            manage your posts, track drafts, and publish content.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📝 Manage Posts</h3>
              <p className="text-gray-600">
                Edit drafts, publish new posts, and view all your content in one
                place.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📊 Analytics</h3>
              <p className="text-gray-600">
                Track your post performance and grow your blogging skills over
                time.
              </p>
              <div className="mt-4">
                {loading ? (
                  <p>Loading your posts...</p>
                ) : (
                  <p className="">You have created <span className="font-semibold">{myPosts.length}</span> posts.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className="bg-green-900 text-white rounded-2xl py-12 px-6 shadow">
            <h1 className="text-4xl font-bold mb-3">Welcome to TechiFy</h1>
            <p className="text-lg text-green-100 max-w-xl mx-auto">
              Your personal space to draft, edit, and publish your blog posts
              with ease.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📦 Easy Management</h3>
              <p className="text-gray-600">
                Organize drafts, edit content, and manage all your posts in one
                place.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">
                🚀 Quick Publishing
              </h3>
              <p className="text-gray-600">
                Publish your blogs instantly and share them with your audience.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="text-xl font-semibold mb-2">📊 Insights</h3>
              <p className="text-gray-600">
                Track post performance and grow your blogging skills.
              </p>
            </div>
          </div>

          <div className="bg-gray-50 py-8 px-6 rounded-xl shadow max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-6">How It Works</h3>
            <ol className="list-decimal list-inside space-y-4 text-left text-gray-700">
              <li>
                <span className="font-semibold">Register:</span> Create your
                free account using the sidebar link.
              </li>
              <li>
                <span className="font-semibold">Log In:</span> Access your
                personal dashboard and manage your content.
              </li>
              <li>
                <span className="font-semibold">Create & Publish:</span> Write
                posts, edit drafts, and share your stories instantly.
              </li>
            </ol>
          </div>

          <div className="bg-green-100 py-8 px-6 rounded-xl shadow max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold mb-2">Ready to Start?</h3>
            <p className="text-gray-700 mb-4">
              Join TechiFy today and take control of your blogging journey.
            </p>
            <a
              href="/register"
              className="bg-green-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition"
            >
              Create an Account
            </a>
          </div>
        </>
      )}
    </div>
  );
}
