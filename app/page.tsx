"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import Link from "next/link";
import Image from "next/image";

import bgImage from "./Assets/bgalhajj.png";
import Logoalhajj from "./Assets/Logoalhajj.png";
import pchandra from "./Assets/fotopcandra.png";

export default function Home() {
  const [show, setShow] = useState(true);

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* Background */}
      <Image
        src={bgImage}
        alt="Background"
        fill
        priority
        className="object-cover -z-10"
      />

      {/* Content */}
      <div className="relative z-10">

        {/* Navbar */}
        <div className="mt-20 flex items-center justify-between px-20">
          
          <Image
            src={Logoalhajj}
            alt="Logo Alhajj"
            className="h-12 w-auto"
          />

          <div className="flex items-center justify-center h-7 w-7 rounded-full border border-white/40">
            <Icon icon="mdi:help" className="text-white text-sm" />
          </div>

        </div>

        {/* Main */}
        <div className="flex">

          {/* LEFT */}
          <div>

            <div className="px-20 text-[25px] mt-40 text-white">
              <h1>Masuk Ke <span className="font-semibold">Ruang Al Hajj</span></h1>
            </div>

            {/* Input Nama */}
            <div className="ml-20 mt-8 w-[500px] relative">
              <input
                type="text"
                placeholder="Masukkan Nama Anda"
                className="w-full h-12 bg-white/10 backdrop-blur-md rounded-xl border border-white/40 px-5 pr-12 text-white text-sm placeholder:text-white/60 outline-none"
              />
              <Icon
                icon="mdi:account"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-xl"
              />
            </div>

            {/* Input Password */}
            <div className="ml-20 mt-5 w-[500px] relative">
              <input
                type={show ? "text" : "password"}
                placeholder="Masukkan Password"
                className="w-full h-12 bg-white/10 backdrop-blur-md rounded-xl border border-white/40 px-5 pr-12 text-white text-sm placeholder:text-white/60 outline-none"
              />
              <Icon
                icon={show ? "mdi:eye-outline" : "mdi:eye-off-outline"}
                onClick={() => setShow(!show)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-xl cursor-pointer"
              />
            </div>

            {/* Button */}
            <Link href="/dasboard">
              <div className="ml-20 mt-5 w-[500px]">
                <button className="w-full h-12 bg-[#FDD100] text-black font-semibold rounded-xl cursor-pointer">
                  Masuk ➜
                </button>
              </div>
            </Link>

          </div>

          {/* RIGHT */}
          <div>

            <Image
              src={pchandra}
              alt="Foto Pchandra"
              className="absolute h-160 w-160 ml-35 -mt-10"
            />

            <div className="relative z-10 ml-80 mt-140">
              <h1 className="text-white text-4xl font-semibold">
                Andi Candrawali
              </h1>

              <h1 className="text-[#FDD100] text-2xl ml-10">
                Owner Al Hajj Travel
              </h1>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}