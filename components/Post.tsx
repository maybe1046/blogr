"use client";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

export type PostProps = {
  id: string;
  title: string;
  author: {
    name: string;
    email: string;
  } | null;
  content: string;
  published: boolean;
};

const Post = ({ post }: { post: PostProps }) => {
  const router = useRouter();
  const authorName = post.author ? post.author.name : "Unknown author";
  return (
    <div
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 cursor-pointer hover:shadow-md hover:border-gray-200 transition-all"
      onClick={() => router.push(`/p/${post.id}`)}
    >
      <h2 className="text-xl font-semibold text-gray-900 mb-1">{post.title}</h2>
      <small className="text-sm text-gray-400">By {authorName}</small>
      <div className="mt-3 text-gray-500 text-sm line-clamp-3">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </div>
  );
};

export default Post;
