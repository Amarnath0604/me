import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SAWAD_DATA } from "@/data/sawad";
import { SawadShell } from "@/components/sawad/SawadShell";
import { ContactSection } from "@/components/sawad/ContactSection";
import { HeroAppear } from "@/components/sawad/MotionPrimitives";

export async function generateStaticParams() {
  return SAWAD_DATA.blog.items.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  const post = SAWAD_DATA.blog.items.find((p) => p.slug === slug);
  if (!post) return undefined;

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = SAWAD_DATA.blog.items.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <SawadShell>
      <HeroAppear delay={0.15} className="w-full flex flex-col gap-[24px]">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-[14px] text-[#998f8f] hover:text-[#f46c38] transition-colors w-fit"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Engineering Highlights
        </Link>

        <div className="flex flex-col gap-[12px]">
          <div className="flex items-center gap-4 text-[14px] text-[#998f8f]">
            <time>{post.date}</time>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="text-[32px] min-[810px]:text-[42px] font-bold leading-[115%] text-white">
            {post.title}
          </h1>
        </div>

        <div className="flex flex-col gap-[18px] text-[16px] leading-[160%] text-[#998f8f]">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </HeroAppear>

      <ContactSection />
    </SawadShell>
  );
}
