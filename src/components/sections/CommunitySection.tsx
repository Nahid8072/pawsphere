"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { communityPosts } from "@/lib/data";
import { Heart, MessageSquare, Share2, Sparkles, ShieldCheck } from "lucide-react";
import { useState } from "react";

export default function CommunitySection() {
  const [likes, setLikes] = useState<Record<number, boolean>>({});

  const toggleLike = (idx: number) => {
    setLikes((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const handleScrollToWaitlist = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector("#waitlist");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="community" className="section-padding bg-background relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-[40%] -right-[15%] w-[45%] h-[45%] rounded-full bg-teal/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] -left-[10%] w-[35%] h-[35%] rounded-full bg-coral/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="PawSphere Community"
          title="Connect, Share, and Learn Together"
          subtitle="Join a loving, moderated space where pet parents, vet professionals, and shelters connect. Share stories, ask questions, or discover adoptable pets."
        />

        {/* Mockup Community Feed Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {communityPosts.map((post, idx) => {
            const hasBadge = !!post.badge;
            const isLiked = !!likes[idx];

            return (
              <ScrollReveal
                key={idx}
                delay={idx * 0.08}
                className="bg-surface dark:bg-surface-secondary border border-border/10 rounded-3xl p-6 shadow-sm flex flex-col justify-between h-full card-hover relative group overflow-hidden"
              >
                {/* Visual indicator based on post type */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-teal/20 group-hover:bg-teal transition-all" />

                {/* Post Author / Header */}
                <div>
                  <div className="flex items-center justify-between pb-3 border-b border-border/10 mb-4">
                    <div className="flex items-center space-x-3">
                      {/* Avatar Mock */}
                      <div className="h-9 w-9 rounded-full bg-teal/10 flex items-center justify-center font-heading font-extrabold text-xs text-teal">
                        {post.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-heading font-extrabold text-sm text-navy dark:text-foreground">
                          {post.author}
                        </h4>
                        <span className="text-[10px] text-navy-light">{post.time}</span>
                      </div>
                    </div>

                    {/* Verification Badges */}
                    {hasBadge && (
                      <span className={`px-2 py-0.5 text-[9px] font-bold rounded-full flex items-center space-x-1 ${
                        post.type === "vet-answer"
                          ? "bg-teal/10 text-teal dark:text-teal-light border border-teal/20"
                          : "bg-coral/10 text-coral dark:text-coral-light border border-coral/20"
                      }`}>
                        <ShieldCheck className="h-3 w-3" />
                        <span>{post.badge}</span>
                      </span>
                    )}
                  </div>

                  {/* Post Content */}
                  <p className="text-xs text-navy-light font-body leading-relaxed mb-6">
                    {post.content}
                  </p>
                </div>

                {/* Engagement / Actions */}
                <div className="pt-4 border-t border-border/10 flex items-center justify-between text-navy-light text-xs font-semibold">
                  <span className="text-[10px] text-navy-light opacity-80">
                    {post.engagement}
                  </span>

                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => toggleLike(idx)}
                      className={`p-1.5 rounded-lg hover:bg-teal/5 flex items-center space-x-1 transition-all ${
                        isLiked ? "text-coral" : "text-navy-light hover:text-teal"
                      }`}
                      aria-label="Like post"
                      id={`community-post-like-${idx}`}
                    >
                      <Heart className={`h-4 w-4 ${isLiked ? "fill-coral text-coral" : ""}`} />
                    </button>
                    <button
                      className="p-1.5 rounded-lg hover:bg-teal/5 text-navy-light hover:text-teal transition-all"
                      aria-label="Comment on post"
                      id={`community-post-comment-${idx}`}
                    >
                      <MessageSquare className="h-4 w-4" />
                    </button>
                    <button
                      className="p-1.5 rounded-lg hover:bg-teal/5 text-navy-light hover:text-teal transition-all"
                      aria-label="Share post"
                      id={`community-post-share-${idx}`}
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

              </ScrollReveal>
            );
          })}
        </div>

        {/* Community Footer Notice */}
        <ScrollReveal delay={0.3} className="text-center p-6 bg-teal/5 dark:bg-teal/10 rounded-2xl max-w-2xl mx-auto border border-teal/10 flex items-center justify-center space-x-2 text-xs text-teal dark:text-teal-light font-semibold">
          <Sparkles className="h-4.5 w-4.5 text-coral animate-pulse-soft" />
          <span>All community channels are fully moderated. Expert advice is verified before display.</span>
        </ScrollReveal>

      </div>
    </section>
  );
}
