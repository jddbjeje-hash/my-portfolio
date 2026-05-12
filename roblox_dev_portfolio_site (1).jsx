export default function RobloxDevPortfolio() {
  const projects = [
    {
      title: 'Blade Arena',
      description:
        'Fast-paced PvP combat game with custom abilities, ranked matchmaking, and seasonal rewards.',
      stats: '2.1M+ Visits • 92% Like Ratio',
    },
    {
      title: 'City Life RP',
      description:
        'Open-world roleplay experience featuring advanced vehicle systems, jobs, and housing.',
      stats: '850K+ Visits • 14K Favorites',
    },
    {
      title: 'Tower Escape',
      description:
        'Obstacle survival game with procedural maps, timed events, and progression systems.',
      stats: '410K+ Visits • Featured Event Winner',
    },
  ];

  const skills = [
    'Lua / Luau Scripting',
    'UI Design',
    'Game Systems',
    'Data Stores',
    'Optimization',
    'Building & Mapping',
    'Combat Mechanics',
    'Multiplayer Networking',
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 via-transparent to-cyan-500/20" />

        <div className="relative max-w-6xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 border border-zinc-700 text-sm mb-6">
              Roblox Developer • Game Designer • Scripter • @liamnba15
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight">
              liamnba15 — Building immersive Roblox experiences.
            </h1>

            <p className="mt-6 text-zinc-300 text-lg leading-relaxed max-w-xl">
              I create engaging Roblox games with polished gameplay systems,
              scalable scripting, optimized performance, and player-focused
              design.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <button className="px-6 py-3 rounded-2xl bg-emerald-500 text-black font-semibold hover:scale-105 transition-transform">
                View Projects
              </button>

              <button className="px-6 py-3 rounded-2xl border border-zinc-700 hover:bg-zinc-900 transition-colors">
                Contact Me
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-6 shadow-2xl">
              <div className="aspect-video rounded-2xl bg-gradient-to-br from-emerald-400 to-cyan-500 p-[1px]">
                <div className="w-full h-full rounded-2xl bg-zinc-950 flex items-center justify-center text-center p-8">
                  <div>
                    <div className="text-6xl mb-4">🎮</div>
                    <h2 className="text-2xl font-bold">
                      Roblox Game Development
                    </h2>
                    <p className="text-zinc-400 mt-3">
                      Custom gameplay systems, monetization, UI, and polished
                      multiplayer experiences.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="bg-zinc-950 rounded-2xl p-4 border border-zinc-800 text-center">
                  <div className="text-2xl font-bold text-emerald-400">3+</div>
                  <div className="text-sm text-zinc-400 mt-1">Years Exp.</div>
                </div>

                <div className="bg-zinc-950 rounded-2xl p-4 border border-zinc-800 text-center">
                  <div className="text-2xl font-bold text-cyan-400">3M+</div>
                  <div className="text-sm text-zinc-400 mt-1">Game Visits</div>
                </div>

                <div className="bg-zinc-950 rounded-2xl p-4 border border-zinc-800 text-center">
                  <div className="text-2xl font-bold text-yellow-400">15+</div>
                  <div className="text-sm text-zinc-400 mt-1">Projects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <h2 className="text-4xl font-bold">Featured Projects</h2>
            <p className="text-zinc-400 mt-2">
              Some Roblox experiences I’ve designed and developed.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden hover:-translate-y-1 transition-transform"
            >
              <div className="aspect-video bg-gradient-to-br from-zinc-800 to-zinc-950 flex items-center justify-center text-5xl">
                🕹️
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-semibold">{project.title}</h3>
                <p className="text-zinc-400 mt-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-sm text-emerald-400 font-medium">
                    {project.stats}
                  </span>

                  <button className="text-sm px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors">
                    Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-zinc-800 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-4xl font-bold">Skills & Services</h2>
              <p className="text-zinc-400 mt-4 leading-relaxed max-w-xl">
                I specialize in Roblox game development from concept to release,
                including scripting, UI systems, gameplay balancing, and
                optimization.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skill) => (
                <div
                  key={skill}
                  className="bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4"
                >
                  <span className="font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 border border-zinc-800 rounded-[2rem] p-12">
          <h2 className="text-5xl font-black tracking-tight">
            Ready to build something amazing?
          </h2>

          <p className="text-zinc-300 text-lg mt-6 leading-relaxed max-w-2xl mx-auto">
            Available for commissions, long-term development, and collaborative Roblox projects. Contact me at jddbjeje@gmail.com for business inquiries.
          </p>

          <div className="flex justify-center gap-4 flex-wrap mt-10">
            <button className="px-8 py-4 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition-transform">
              Discord: 0bito4uchia
            </button>

            <a href="https://www.roblox.com/users/profile?username=liamnba15" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-2xl border border-zinc-700 hover:bg-zinc-900 transition-colors inline-block">
              Roblox Profile — @liamnba15
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
