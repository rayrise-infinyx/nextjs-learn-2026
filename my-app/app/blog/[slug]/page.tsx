import { Metadata } from "next";
import { notFound } from "next/navigation";

const posts = {
  manish: {
    title: "Learn Next.js",
    description: "Beginner guide to Next.js",
  },
  mumuk: {
    title: "SEO Basics",
    description: "Learn SEO step by step",
  },
};

// 1️⃣ Static pages
export async function generateStaticParams() {
  return [{ slug: "manish" }, { slug: "mumuk" }];
}

// 2️⃣ Dynamic SEO (params MUST be awaited)
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  const post = posts[slug];

  return {
    title: post?.title ?? "Post Not Found",
    description: post?.description ?? "No description available",
  };
}

// 3️⃣ Page component (params MUST be awaited)
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = posts[slug];

  // 🔥 THIS triggers not-found.tsx
  if (!post) {
    notFound();
  }

  return <h1>{post.title}</h1>;
}