import { aboutme_info } from "../data/aboutme_info";
import { Link } from "react-router";

export function MainPage() {
  const pages = [
    { label: "About Me", to: "/about" },
    { label: "Projects", to: "/projects" },
    { label: "Image", to: "/image" },
  ];

  return (
    <main className="flex flex-col min-h-screen items-center justify-center gap-8 px-4 text-center">
      <img
        src={aboutme_info.photo}
        alt={aboutme_info.name}
        className="h-48 w-48 rounded-full object-cover"
      />

      <div>
        <h1 className="text-4xl font-bold">Welcome to my portfolio</h1>
        <h1 className="text-4xl font-bold">I'm Woobin</h1>
        <p className="mt-2 text-gray-700">{aboutme_info.shortIntro}</p>
      </div>

      <div className="flex flex-col w-full max-w-xs gap-4">
        {pages.map((page) => (
          <Link
            key={page.to}
            to={page.to}
            className="rounded-xl bg-sky-200 py-4 text-2xl font-medium text-black hover:bg-sky-300"
          >
            {page.label}
          </Link>
        ))}
      </div>
    </main>
  );
}