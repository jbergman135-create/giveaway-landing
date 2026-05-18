"use client";

export function Footer() {
  return (
    <footer className="bg-primary-2 text-white">
      <div className="mx-auto max-w-[1120px] px-5 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="font-['Epilogue',sans-serif] text-[18px] font-extrabold tracking-[0.08em] text-accent">
            THE AUS
          </div>

          <div className="grid flex-1 grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
            {[
              {
                title: "Platform",
                links: ["How It Works", "Active Giveaways", "Past Winners", "Leaderboard"],
              },
              {
                title: "Account",
                links: ["Create Account", "Login", "Referral Program"],
              },
              {
                title: "Legal & Trust",
                links: [
                  "Terms & Conditions",
                  "Privacy Policy",
                  "Anti-Duplicate Policy",
                  "Winner Selection Process",
                ],
              },
              {
                title: "Support",
                links: ["Contact Us", "Help Center", "Report Issue"],
              },
            ].map((col) => (
              <div key={col.title}>
                <div className="text-[12px] font-extrabold tracking-[0.08em] text-accent">
                  {col.title}
                </div>
                <ul className="mt-4 space-y-3 text-[13px] text-white/70">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="hover:text-white">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-[12px] text-white/60">
          © {new Date().getFullYear()} Giveaway Platform. All rights Reserved.
        </div>
      </div>
    </footer>
  );
}

