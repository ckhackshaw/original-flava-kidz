import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faLinkedinIn,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";

export default function SiteFooter() {
  return (
    <footer className="bg-zinc-100 px-6 py-16 sm:px-10 lg:px-16">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 border-t border-zinc-300 pt-10 text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <span className="text-base font-black text-zinc-800">
            Original Flava Kidz
          </span>
        </div>

        <div className="flex items-center gap-5 text-lg text-zinc-600">
          <a href="#" aria-label="Instagram" className="hover:text-zinc-900">
            <FontAwesomeIcon width={20} height={20} icon={faInstagram} />
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-zinc-900">
            <FontAwesomeIcon width={20} height={20} icon={faLinkedinIn} />
          </a>
          <a href="#" aria-label="X" className="hover:text-zinc-900">
            <FontAwesomeIcon width={20} height={20} icon={faXTwitter} />
          </a>
        </div>
      </div>
    </footer>
  );
}
