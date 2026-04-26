import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function PostsPage() {
  const date = new Date().toISOString();
  return (
    <div className="p-8">
      <p>Текущее время: {date}</p>
      <Link href="/posts/create" className="text-blue-500 underline">Create Post</Link>
    </div>
  );
}