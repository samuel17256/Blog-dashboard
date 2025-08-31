import Image from "next/image";

interface Post {
  id: number;
  title: string;
  content: string;
  featured_image_url_full: string | null;
}

export default function PostCard({ post }: { post: Post }) {
     const imageSrc = post.featured_image_url_full;
     console.log("Image URL:", imageSrc);
  return (
    <div className="p-4 border rounded-2xl shadow-md bg-white cursor-pointer hover:shadow-lg transition">
      <div className="relative w-full h-48 rounded-xl overflow-hidden">
        <Image
          src={imageSrc || "/placeholder.jpg"}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>
      <h2 className="text-lg font-bold mt-3">{post.title}</h2>
      <p className="text-gray-600 text-sm mt-1 line-clamp-3">
        {post.content}
      </p>
    </div>
  );
}
