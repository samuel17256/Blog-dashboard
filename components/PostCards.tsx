import Link from "next/link";

interface PostCardProps {
  post: {
    id: number;
    title: string;
    content: string;
    featured_image_url_full: string | null;
  };
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Link href={`/posts/${post.id}`} className="block bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
      {post.featured_image_url_full && (
        <img
          src={post.featured_image_url_full}
          alt={post.title}
          className="w-full h-40 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="font-bold text-lg">{post.title}</h3>
        <p className="text-gray-600 mt-2">{post.content.slice(0, 80)}...</p>
      </div>
    </Link>
  );
}
