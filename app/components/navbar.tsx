import 'react'
import {
  Briefcase,
  FolderKanban,
  Sparkles,
  BookOpen,
  Layers,
  Moon,
  FileText,
  Palette,
  Code2,
  Calendar,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { FaPaperPlane } from "react-icons/fa";
import Image from "next/image";


const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 bg-bg-primary/95 backdrop-blur-md">
      <header className="w-full max-w-345 mx-auto px-6 md:px-10 pt-5 flex items-center justify-between">
        <a
          href="/"
          className="flex items-center gap-2.5 text-[25px] font-bold tracking-tight text-text-primary"
        >
          <Image
            src="https://ik.imagekit.io/84bzzsqpdl/ImageTest/transparentLogo.png?updatedAt=1796299750854"
            alt="Project preview"
            width={80}
            height={55}
          />
        </a>

        <nav className="hidden lg:flex items-center gap-7 bg-bg-surface border border-border-subtle shadow-[0_2px_10px_rgba(0,0,0,0.02)] px-7 py-3 rounded-full text-[20px] font-medium text-text-primary">
          <a href="/About" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span>About</span>
          </a>
          <a href="/Projects" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span>Projects</span>
          </a>
          <a href="./Why" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span>Why Me</span>
          </a>
          <a href="/Journey" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span>Journey</span>
          </a>
          <a href="/Stack" className="flex items-center gap-2 hover:opacity-70 transition-opacity">
            <span>Stack</span>
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            aria-label="Toggle Theme"
            className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center hover:bg-accent-hover transition-colors cursor-pointer"
          >
            <Moon className="w-4 h-4 fill-current" />
          </button>

          <a
            href="/Contact"
            className="inline-flex items-center gap-2 bg-bg-surface hover:bg-surface-subtle text-text-primary border border-border-subtle text-[20px] font-semibold px-4 py-2.5 rounded-full transition-colors"
          >
            <FaPaperPlane className="w-4 h-4" />
            <span>Contact</span>
          </a>
        </div>
      </header>
    </div>
  )
}

export default Navbar
