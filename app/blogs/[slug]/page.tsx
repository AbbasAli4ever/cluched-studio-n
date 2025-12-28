"use client";

import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { use, useEffect, useRef } from "react";
import blogsData from "@/data/blogs/blogs.json";
import { OutlinedButton } from "@/components/OutlinedButton";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const blog = blogsData.find((b) => b.slug === slug);
  const relatedBlogs = blogsData.filter((b) => b.slug !== slug).slice(0, 3);

  const asideRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const articleRef = useRef<HTMLElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const aside = asideRef.current;
    const container = containerRef.current;
    const article = articleRef.current;
    const main = mainRef.current;

    if (!aside || !container || !article || !main) return;

    // Only run on desktop
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Create the scroll-triggered animation
      // Unpin when the main section ends (before ContentWrapperSection)
      ScrollTrigger.create({
        trigger: container,
        start: "top 100px",
        endTrigger: main,
        end: "bottom bottom",
        pin: aside,
        pinSpacing: false,
        pinReparent: false,
        markers: false,
        onEnter: () => {
          // Remove any pin-spacer overflow
          const pinSpacer = aside.parentElement;
          if (pinSpacer && pinSpacer.classList.contains('pin-spacer')) {
            pinSpacer.style.height = 'auto';
            pinSpacer.style.overflow = 'visible';
          }
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, [blog]);

  if (!blog) {
    notFound();
  }

  return (
    <main ref={mainRef} className="relative w-full min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 lg:py-40 xl:py-[200px] px-4 sm:px-6 lg:px-4">
        <div className="max-w-[1040px] mx-auto">
          <div className="max-w-5xl">
            <p
              className="text-white text-xs sm:text-sm md:text-base mb-4 sm:mb-6 md:mb-8 uppercase tracking-[0.15em] sm:tracking-[0.2em] font-normal"
              style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
            >
              {blog.date.toUpperCase()}
            </p>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-[50px] font-bold mb-4 sm:mb-6 md:mb-8 leading-[1.1] sm:leading-[1.05] md:leading-[0.95]"
              style={{
                fontFamily: "'Hitmarker Normal', sans-serif",
                color: "#FFFFFF",
              }}
            >
              {blog.title}
            </h1>
            <p
              className="text-white text-base sm:text-lg md:text-xl lg:text-2xl font-normal leading-relaxed"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {blog.excerpt}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="relative w-full px-4 sm:px-6 lg:px-4 pb-12 sm:pb-16 md:pb-20 lg:pb-24 overflow-visible" ref={containerRef}>
        <div className="max-w-[1040px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12 relative">
            {/* Sidebar - About Our Studio & Related Articles */}
            <div className="lg:col-span-4 order-2 lg:order-1 relative">
              <aside ref={asideRef} className="w-full">
                <div className="h-auto bg-[#0f0f0f] p-4 sm:p-5 md:p-6 lg:p-4 space-y-6 md:space-y-8">
                {/* About Our Studio */}
                <div className="">
                  <div className="flex items-center gap-2 mb-3 md:mb-2">
                    <Image
                      alt="Star Icon"
                      width={20}
                      height={20}
                      src={"/blogstar.svg"}
                      className="w-5 h-5 sm:w-6 sm:h-6"
                    />
                    <h3
                      className="text-xl sm:text-2xl font-bold"
                      style={{
                        fontFamily: "'Hitmarker Normal', sans-serif",
                        background:
                          "linear-gradient(180deg, #FFFFFF 0%, #C1F611 100%)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        backgroundClip: "text",
                      }}
                    >
                      About Our Studio
                    </h3>
                  </div>
                  <p
                    className="text-base sm:text-lg leading-relaxed mb-5 md:mb-6"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #999999 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    We create casual games designed to help you relax, not
                    stress. Every game is crafted with care to give you a break
                    from the chaos.
                  </p>
                  <div className="flex justify-center">
                    <OutlinedButton
                      text="EXPLORE GAMES"
                      href="/games"
                      icon="/icon-1.svg"
                    />
                  </div>
                </div>

                {/* Related Articles */}
                <div className="">
                  <h3
                    className="text-xl sm:text-2xl font-bold mb-4 sm:mb-5 md:mb-6"
                    style={{
                      fontFamily: "'Hitmarker Normal', sans-serif",
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #C1F611 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Related Articles
                  </h3>

                  <div className="flex flex-col gap-2">
                    {relatedBlogs.map((relatedBlog, index) => (
                      <div key={relatedBlog.id} className="flex flex-col gap-2">
                      <div>
                        <Link
                          href={`/blogs/${relatedBlog.slug}`}
                          className="block group bg-[#1A1A1A] hover:bg-[#242424] transition-all p-4 sm:p-5 relative"
                        >
                          <div className="space-y-2">
                            <div className="flex justify-between w-full">
                              <p
                                className="text-xs sm:text-sm text-white tracking-wide"
                                style={{
                                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                                }}
                              >
                                Gaming Tips
                              </p>
                              <img
                                className="w-2.5 h-2.5 sm:w-3 sm:h-3"
                                alt="Vector"
                                src="/vector-34-2.svg"
                              />
                            </div>
                            <h4
                              className="text-sm sm:text-base font-normal pr-6 sm:pr-8"
                              style={{
                                fontFamily: "'Plus Jakarta Sans', sans-serif",
                                background:
                                  "linear-gradient(180deg, #FFFFFF 0%, #999999 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                              }}
                            >
                              {relatedBlog.title}
                            </h4>
                          </div>
                        </Link>

                      </div>
                      {index < relatedBlogs.length - 1 && (
                          <div className="border-b border-[#1A1A1A]" />
                        )}
                        </div>
                    ))}
                  </div>
                </div>
              </div>
              </aside>
            </div>

            {/* Main Content */}
            <article className="lg:col-span-8 order-1 lg:order-2" ref={articleRef}>
              {/* Featured Image */}
              <div className="w-full mb-8 sm:mb-10 md:mb-12">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  width={1200}
                  height={600}
                  className="w-full h-auto object-cover rounded-sm"
                />
              </div>

              {/* Article Content */}
              <div className="prose prose-invert max-w-none">
                {blog.content.map((section, index) => {
                  if (section.type === "paragraph") {
                    return (
                      <p
                        key={index}
                        className="text-gray-300 text-sm sm:text-base leading-relaxed mb-6 sm:mb-8"
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                        }}
                      >
                        {section.text}
                      </p>
                    );
                  }

                  if (section.type === "heading") {
                    return (
                      <h2
                        key={index}
                        className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 mt-10 sm:mt-12 md:mt-16"
                        style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                      >
                        <span
                          style={{
                            background:
                              "linear-gradient(180deg, #FFFFFF 0%, #C1F611 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text",
                          }}
                        >
                          {section.text}
                        </span>
                      </h2>
                    );
                  }

                  if (section.type === "quote") {
                    return (
                      <blockquote
                        key={index}
                        className="bg-[#262626] px-4 sm:px-5 md:px-6 py-3 sm:py-4 my-6 sm:my-8 italic"
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",

                        }}
                      >
                        <p className="text-white text-base sm:text-lg" style={{
                          background:
                              "linear-gradient(180deg, #FFFFFF 0%, #93F313 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                        }}>
                          {section.text}
                        </p>
                      </blockquote>
                    );
                  }

                  if (section.type === "image" && "src" in section && "alt" in section) {
                    return (
                      <div key={index} className="w-full my-8 sm:my-10 md:my-12">
                        <Image
                          src={section.src!}
                          alt={section.alt!}
                          width={1200}
                          height={600}
                          className="w-full h-auto object-cover rounded-sm"
                        />
                      </div>
                    );
                  }

                  return null;
                })}

                {/* Tags */}
                <div className="flex gap-2 sm:gap-3 pt-6 sm:pt-8 flex-wrap mt-10 sm:mt-12 md:mt-16">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 bg-[#93F313]/10 text-[#93F313] border border-[#93F313]/20 rounded-full text-xs sm:text-sm"
                      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
