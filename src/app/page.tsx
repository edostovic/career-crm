import { SignInButton, SignedIn, SignedOut } from "@clerk/nextjs";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="max-w-2xl text-center space-y-6">
        <h1 className="font-serif-display text-5xl md:text-6xl text-[#1A1A2E]">
          Your Career,<br />
          <span className="text-[#00D084]">Orchestrated.</span>
        </h1>
        <p className="text-lg text-gray-600 leading-relaxed">
          Track applications like a sales pipeline. Tailor resumes with AI.
          Prep for interviews with a personal coach. All in one command center.
        </p>

        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-[#1A1A2E] text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-[#2a2a4e] transition-colors">
              Get Started Free
            </button>
          </SignInButton>
        </SignedOut>

        <SignedIn>
          <a href="/dashboard/kanban" className="inline-block bg-[#00D084] text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-[#00b873] transition-colors">
            Go to Dashboard
          </a>
        </SignedIn>

        <div className="grid grid-cols-3 gap-4 pt-12 text-center text-sm text-gray-500">
          <div className="p-4"><span className="text-[#00D084] text-2xl block font-bold">AI</span> Resume Tailoring</div>
          <div className="p-4"><span className="text-[#00D084] text-2xl block font-bold">Kanban</span> Pipeline CRM</div>
          <div className="p-4"><span className="text-[#00D084] text-2xl block font-bold">Coach</span> Interview Prep</div>
        </div>
      </div>
    </main>
  );
}
