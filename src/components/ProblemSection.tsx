"use client";

import { motion } from "framer-motion";
import { Twitter, MessageCircle } from "lucide-react";

interface Tweet {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  content: string;
  date: string;
}

// These will be replaced with real tweets from X.com
const placeholderTweets: Tweet[] = [
  {
    id: "1",
    author: "Placeholder",
    handle: "@placeholder",
    avatar: "P",
    content: "Loading real tweets from X.com...",
    date: "Dec 2024",
  },
];

interface ProblemSectionProps {
  tweets?: Tweet[];
}

export default function ProblemSection({ tweets = placeholderTweets }: ProblemSectionProps) {
  return (
    <section className="py-24 bg-[var(--background-secondary)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--error)]/10 border border-[var(--error)]/20 mb-6">
            <MessageCircle className="w-4 h-4 text-[var(--error)]" />
            <span className="text-sm text-[var(--error)]">Sound familiar?</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            The Problem with AI-Generated <span className="gradient-text">Design</span>
          </h2>
          <p className="text-lg text-[var(--foreground-muted)] max-w-2xl mx-auto">
            Vibecoders everywhere are struggling with the same issues. AI tools generate components that just don&apos;t work together.
          </p>
        </motion.div>

        {/* Tweet grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tweets.map((tweet, index) => (
            <motion.div
              key={tweet.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="gradient-border p-5"
            >
              {/* Author */}
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--secondary)] flex items-center justify-center text-white font-semibold">
                  {tweet.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-[var(--foreground)] truncate">
                    {tweet.author}
                  </p>
                  <p className="text-sm text-[var(--foreground-muted)]">
                    {tweet.handle}
                  </p>
                </div>
                <Twitter className="w-5 h-5 text-[#1DA1F2]" />
              </div>

              {/* Content */}
              <p className="text-[var(--foreground)] mb-3 leading-relaxed">
                {tweet.content}
              </p>

              {/* Date */}
              <p className="text-sm text-[var(--foreground-muted)]">
                {tweet.date}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Solution teaser */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-lg text-[var(--foreground-muted)] mb-4">
            What if there was a tool that understood design systems from the ground up?
          </p>
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] rounded-lg text-white font-semibold hover:opacity-90 transition-opacity"
          >
            See how DESY solves this
          </a>
        </motion.div>
      </div>
    </section>
  );
}
