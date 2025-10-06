import Image from "next/image";
import Link from "next/link";

import { FaGithub } from "react-icons/fa";

export default function Home() {
  return (
    <div>
      <main className="flex flex-col gap-[3.5rem] justify-center items-center h-screen">
        <div className="flex flex-col items-center text-xl">
          <h3 className="font-bold text-2xl">Hi! Yash here!</h3>
          <p>This is my portfolio site.</p>
        </div>
        <div className="flex flex-col gap-2 items-center">
          <h3 className="font-bold text-xl">Follow my Socials!</h3>
          <Link href="https://github.com/yashghogre" target="_blank">
            <FaGithub size={30} />
          </Link>
        </div>
      </main>
    </div>
  );
}
