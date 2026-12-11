
"use client";

import { ArrowUpRight } from "lucide-react";

export default function NewsletterForm() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email");

    console.log("Newsletter email:", email);

    e.currentTarget.reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex max-w-[280px] items-center bg-[#333333]"
    >
      <input
        type="email"
        name="email"
        placeholder="Enter email"
        aria-label="Email address"
        required
        className="h-10 min-w-0 flex-1 bg-transparent px-3 text-sm text-white outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        aria-label="Subscribe to newsletter"
        className="flex h-10 w-10 shrink-0 items-center justify-center text-white transition-colors hover:text-cyan-400"
      >
        <ArrowUpRight className="size-5" />
      </button>
    </form>
  );
}
