"use client";

import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";
import blogsData from "@/data/blogs/blogs.json";
import { OutlinedButton } from "@/components/OutlinedButton";

export default function BlogsPage() {
  const relatedBlogs = blogsData.slice(1, 4);

  return (
    <main className="relative w-full min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative w-full pt-40 pb-24 px-4">
        <div className="max-w-[1440px] mx-auto">
          <div className="max-w-5xl">
            <p
              className="text-white text-base mb-8 uppercase tracking-[0.2em] font-normal"
              style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
            >
              DECEMBER 15, 2025
            </p>
            <h1
              className="text-7xl md:text-8xl lg:text-[120px] font-bold mb-8 leading-[0.95]"
              style={{
                fontFamily: "'Hitmarker Normal', sans-serif",
                color: "#FFFFFF",
              }}
            >
              Why Casual Games Are the Best Stress Relievers
            </h1>
            <p
              className="text-white text-xl md:text-2xl font-normal"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              (And Yes, You Can Actually Relax While Gaming)
            </p>
          </div>
        </div>
      </section>

      {/* Main Content with Sidebar */}
      <section className="relative w-full px-4 pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar - About Our Studio & Related Articles */}
            <aside className="lg:col-span-3 order-2 lg:order-1">
              <div className="lg:sticky lg:top-32 space-y-8">
                {/* About Our Studio */}
                <div className="bg-[#0A0A0A] border border-[#1A1A1A] rounded-lg p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="text-[#C1F611]"
                    >
                      <path
                        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                        fill="currentColor"
                      />
                    </svg>
                    <h3
                      className="text-[#C1F611] text-lg font-bold"
                      style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                    >
                      About Our Studio
                    </h3>
                  </div>
                  <p
                    className="text-gray-300 text-sm leading-relaxed mb-6"
                    style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                  >
                    We create casual games designed to help you relax, not
                    stress. Every game is crafted with care to give you a break
                    from the chaos.
                  </p>
                  <OutlinedButton
                    text="EXPLORE GAMES"
                    href="/games"
                    icon="/vector-2.svg"
                    className="w-full"
                  />
                </div>

                {/* Related Articles */}
                <div>
                  <h3
                    className="text-[#C1F611] text-xl font-bold mb-6"
                    style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                  >
                    Related Articles
                  </h3>

                  <div className="space-y-4">
                    {relatedBlogs.map((blog) => (
                      <Link
                        key={blog.id}
                        href={`/blogs/${blog.slug}`}
                        className="block group bg-[#0A0A0A] border border-[#1A1A1A] rounded-lg p-4 hover:border-[#C1F611]/30 transition-colors"
                      >
                        <div className="space-y-2">
                          <p
                            className="text-xs text-gray-500 uppercase tracking-wider"
                            style={{
                              fontFamily: "'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            Gaming Tips
                          </p>
                          <h4
                            className="text-white text-sm font-normal group-hover:text-[#C1F611] transition-colors line-clamp-2"
                            style={{
                              fontFamily: "'Plus Jakarta Sans', sans-serif",
                            }}
                          >
                            {blog.title}
                          </h4>
                          <ChevronRightIcon className="w-4 h-4 text-gray-500 group-hover:text-[#C1F611] group-hover:translate-x-1 transition-all" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <article className="lg:col-span-9 order-1 lg:order-2">
              {/* Article Content */}
              <div className="prose prose-invert max-w-none">
                <p
                  className="text-gray-300 text-base leading-relaxed mb-8"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Life is loud. The notifications never stop; the days fly by,
                  and it seems nearly impossible to find the time to truly
                  unplug. That's why casual games exist.
                </p>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-12"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Casual gaming isn't about spending hours training and
                  competing at a professional level. It's those small, soothing
                  moments where your mind slows down, your focus increases, and
                  stress takes a backseat.
                </p>

                {/* Main Heading */}
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4 mt-16"
                  style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                >
                  Why Casual Games{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #93F313 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Calm the Mind
                  </span>
                </h2>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-12"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Casual games are designed to be easy to master and hard to
                  put down, and that does their best. There are no complicated
                  rules to remember or penalties for backsliding. Play at your
                  own pace and on your own terms. This sense of control is
                  important. When everything else seems rushed, casual games
                  give you room to define speed, challenge, and experience. Just
                  a few minutes of play can change your mood and help you regain
                  your breath.
                </p>

                <div
                  className="bg-gradient-to-r from-[#93F313]/10 to-transparent border-l-4 border-[#93F313] p-6 mb-12 rounded-r"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <p className="text-gray-300 italic">
                    Without leaderboards, rankings, and fierce competition, many
                    people assume that playing video games especially casual
                    games stress. However, it's not necessary for stress to
                    commit.
                  </p>
                </div>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-12"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Selecting gaming experiences that don't need perfection is key
                  to unwinding while playing: games that allow you to fail
                  without getting upset, games that prioritize consistency,
                  creativity, and curiosity over winning all the time. Gaming
                  becomes what it was always intended to be: Fun.
                </p>

                {/* Second Main Section */}
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4 mt-16"
                  style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                >
                  Built for Real Life, Not{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #93F313 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Endless Hours
                  </span>
                </h2>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-8"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  It's understandable if some people don't have many free hours.
                  Real life is compatible with casual gaming. A few rounds
                  before bed, a brief session during a break, or a chance to
                  relax after an exhausting working day.
                </p>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-12"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  That adaptability has great power. It implies that you can
                  enjoy gaming without having to "commit." Simply play whenever
                  and however you want.
                </p>

                {/* Large Image */}
                <div className="relative h-96 rounded-lg overflow-hidden mb-12">
                  <img
                    src="/group-62-1.png"
                    alt="Gaming setup"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Third Section */}
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4 mt-16"
                  style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                >
                  More Than Games.{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #93F313 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    It's a Safe Escape
                  </span>
                </h2>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-12"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  This is more than just a compilation of games. It's a place to
                  unplug stress, clear your head, and have fun guilt-free.
                  There's always something waiting for you, whether your goals
                  are to discover new worlds, pursue minor victories, or just
                  relax.
                </p>

                {/* Final Section */}
                <h2
                  className="text-4xl md:text-5xl font-bold mb-4 mt-16"
                  style={{ fontFamily: "'Hitmarker Normal', sans-serif" }}
                >
                  How It All Started for{" "}
                  <span
                    style={{
                      background:
                        "linear-gradient(180deg, #FFFFFF 0%, #93F313 100%)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    Us
                  </span>
                </h2>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-6"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Our studio started as a small idea.
                </p>

                <div
                  className="bg-gradient-to-r from-[#93F313]/10 to-transparent border-l-4 border-[#93F313] p-6 mb-12 rounded-r"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  <p className="text-gray-300 italic">
                    What if games could help people relax instead of
                    overwhelming them?
                  </p>
                </div>

                <p
                  className="text-gray-300 text-base leading-relaxed mb-8"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  This concept has grown into something much more with the help
                  of a dedicated, knowledgeable, and dedicated workforce. Our
                  goal was to create a gaming studio that caters to all age
                  groups, allows different genres to coexist, offers innovative
                  concepts and stress-free gameplay.
                </p>

                <p
                  className="text-gray-300 text-base leading-relaxed"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  We create games that don't contain any unnecessary stress.
                  There's no steep learning curve. Just perfect gameplay, fun,
                  and new experiences.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
