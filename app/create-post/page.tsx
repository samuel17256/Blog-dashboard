"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

interface PostData {
  title: string;
  content: string;
  category_id: string;
  featured_image: any | null;
}

interface Category {
  id: string;
  name: string;
}

const CreatePostPage = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<PostData>({
    title: "",
    content: "",
    category_id: "",
    featured_image: new File([], ""),
  });
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          "https://test.blockfuselabs.com/api/categories"
        );
        const data = await res.json();
        if (res.ok) {
          setCategories(data.data || data); // Handle nested data if API returns { data: [...] }
        } else {
          console.error("Failed to fetch categories:", data.message);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const files = e.target.files;
  if (files && files.length > 0) {
    setFormData((prev) => ({ ...prev, featured_image: files[0] }));
  }
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const form = new FormData();
      form.append("title", formData.title);
      form.append("content", formData.content);
      form.append("category_id", formData.category_id);
      if (formData.featured_image) {
        form.append("featured_image", formData.featured_image);
      }

      const token = localStorage.getItem("token");

      const res = await fetch("https://test.blockfuselabs.com/api/posts", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: form,
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to create post");

      toast.success("Post created successfully!");

      router.push("/manage");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold">Create New Post</h1>
      <form className="mt-4 space-y-4" onSubmit={handleSubmit}>
        {/* Title */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="border border-gray-300 p-2 w-full rounded"
            required
          />
        </div>

        {/* Content */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className="border border-gray-300 p-2 w-full rounded"
            rows={5}
            required
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Category</label>
          <select
            name="category_id"
            value={formData.category_id}
            onChange={handleChange}
            className="border border-gray-300 p-2 w-full rounded"
            required
          >
            <option value="">Select Category</option>
            {Array.isArray(categories) &&
              categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
          </select>
        </div>

        {/* Featured Image */}
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Featured Image</label>
          <input type="file" onChange={handleFileChange} accept="image/*" />
        </div>

        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Publish
        </button>
      </form>
    </div>
  );
};

export default CreatePostPage;
