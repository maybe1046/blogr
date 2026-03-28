import ReactMarkdown from "react-markdown";

const feed = [
  {
    id: "1",
    title: "Prisma is the perfect ORM for Next.js",
    content:
      "[Prisma](https://github.com/prisma/prisma) and Next.js go _great_ together!",
    published: false,
    author: {
      name: "Nikolas Burk",
      email: "burk@prisma.io",
    },
  },
];

async function getPost(id: string) {
  return feed.find((p) => p.id === id) ?? null;
}

export default async function Page(props: PageProps<"/p/[id]">) {
  const { id } = await props.params;
  const post = await getPost(id);

  if (!post) {
    return <div className="p-8">Post not found.</div>;
  }

  return (
    <article className="bg-white rounded-xl border border-gray-100 shadow-sm p-8 max-w-2xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">{post.title}</h1>
      <p className="text-sm text-gray-400 mb-8">
        By {post.author?.name ?? "Unknown author"}
      </p>
      <div className="text-gray-700 leading-relaxed">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
    </article>
  );
}
