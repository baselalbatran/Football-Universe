import Link from 'next/link'

const sections = [
  { href: "/", label: "Home" },
  { href: "/skills", label: "Skills & Training" },
  { href: "/tactics", label: "Tactics & Game Intelligence" },
  { href: "/motivation", label: "Motivation & Mindset" },
  { href: "/fitness", label: "Fitness & Nutrition" },
  { href: "/injury", label: "Injury Recovery" },
  { href: "/gear", label: "Gear & Equipment" },
  { href: "/community", label: "Community" },
  { href: "/news", label: "News" },
  { href: "/resources", label: "Resources" },
  { href: "/interactive", label: "Interactive" },
  { href: "/multimedia", label: "Multimedia" },
]

export default function Navbar() {
  return (
    <nav className="bg-gray-800 py-3 px-6 flex flex-wrap gap-4 items-center">
      {sections.map((section) => (
        <Link key={section.href} href={section.href}>
          <a className="text-gray-200 hover:text-green-400 font-medium transition">{section.label}</a>
        </Link>
      ))}
    </nav>
  )
}