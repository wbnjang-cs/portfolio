import { aboutme_info } from "../data/aboutme_info";

export function AboutPage() {
  const links = [
    { label: "Email", href: `mailto:${aboutme_info.email}` },
    { label: "GitHub", href: aboutme_info.github },
    { label: "LinkedIn", href: aboutme_info.linkedin },
    { label: "Resume", href: aboutme_info.resume },
  ];

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 text-center">
      <img
        src={aboutme_info.photo}
        alt={aboutme_info.name}
        className="mx-auto h-40 w-40 rounded-full object-cover"
      />
      <h1 className="mt-4 text-3xl font-bold">{aboutme_info.name}</h1>
      <p className="mt-1 text-gray-400">{aboutme_info.shortIntro}</p>
      <p className="mt-6 text-left leading-relaxed">{aboutme_info.introduction}</p>

      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-gray-600 px-4 py-2 hover:bg-gray-800"
          >
            {link.label}
          </a>
        ))}
      </div>
    </main>
  );
}