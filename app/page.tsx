import Post from "../components/Post";

async function getFeeds() {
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
  return feed;
}

export default async function Home() {
  const feeds = await getFeeds();
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Public Feed</h1>
      <div className="flex flex-col gap-4">
        {feeds.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
