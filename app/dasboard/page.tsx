"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";

import Image from "next/image";
import Link from "next/link";

import bgImage from "../Assets/bgalhajj.png";
import Logoalhajj from "../Assets/Logoalhajj.png";
import PP from "../Assets/pp.jpg";
import koperb from "../Assets/koperbagasi.png";
import baju from "../Assets/baju.jpeg";
import bantal from "../Assets/bantalleher.png";

export default function Page() {
  const [date, setDate] = useState("2026-01-01");

  const [showModal, setShowModal] = useState(false);
const router = useRouter();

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
        <div className="mt-20 flex px-20 items-center">
          <Image src={Logoalhajj} alt="Logo" className="h-12 w-auto" />

          <h1 className="text-xl ml-auto text-white">Admin</h1>

          <img src={PP.src} alt="pp" className="h-10 rounded-full ml-3" />

          {/* logout */}
          <div 
          onClick={() => setShowModal(true)}
          className="bg-red-600 h-10 w-10 rounded-md flex items-center justify-center ml-5 cursor-pointer">
            <Icon icon="mdi:exit-to-app" className="text-white text-2xl" />
          </div>
          
        </div>

        {/* Nav */}
        <div className="flex items-center justify-center mt-10 gap-5">

          <div className="bg-[#171717] h-10 w-[200px] border border-white/50 rounded-xl flex items-center justify-center cursor-pointer">
            <Icon icon="mdi:view-dashboard" className="text-white text-xl" />
            <h1 className="text-white ml-3">Dashboard</h1>
          </div>

          <Link href="/administrasi">
            <div className="h-10 w-[200px] flex items-center justify-center cursor-pointer">
              <Icon icon="mdi:file-document-outline" className="text-white text-xl" />
              <h1 className="text-white ml-3">Administrasi</h1>
            </div>
          </Link>

          <Link href="/inventori">
            <div className="h-10 w-[200px] flex items-center justify-center cursor-pointer">
              <Icon icon="mdi:archive" className="text-white text-xl" />
              <h1 className="text-white ml-3">Inventaris</h1>
            </div>
          </Link>

        </div>

        {/* Cards */}
        <div className="flex items-center justify-center mt-8 gap-5">

          {/* Stok Darurat */}
          <div className="h-32 w-80 bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-2xl border border-white/50 flex items-center justify-center">
            <div className="flex items-center">
              <div className="bg-red-600 h-20 w-20 rounded-2xl flex items-center justify-center">
                <Icon icon="mdi:alert" className="text-white text-4xl" />
              </div>

              <div className="ml-6">
                <h1 className="text-white">Stok Darurat</h1>
                <div className="flex items-end gap-2 mt-2">
                  <h1 className="text-white text-4xl">2</h1>
                  <span className="text-white text-4xl">Item</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stok Peringatan */}
          <div className="h-32 w-80 bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-2xl border border-white/50 flex items-center justify-center">
            <div className="flex items-center">
              <div className="bg-orange-600 h-20 w-20 rounded-2xl flex items-center justify-center">
                <Icon icon="mdi:alert" className="text-white text-4xl" />
              </div>

              <div className="ml-6">
                <h1 className="text-white">Stok Peringatan</h1>
                <div className="flex items-end gap-2 mt-2">
                  <h1 className="text-white text-4xl">4</h1>
                  <span className="text-white text-4xl">Item</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tanggal */}
          <div className="h-32 w-100 bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-2xl border border-white/50 flex items-center justify-center">

            <div className="flex items-center">

              <div className="bg-gray-400 h-20 w-20 rounded-2xl flex items-center justify-center">
                <Icon icon="mdi:calendar-month" className="text-white text-4xl" />
              </div>

              <div className="ml-6">

                <div className="flex items-center">
                  <h1 className="text-white text-sm">Tanggal Keberangkatan</h1>

                  <div className="bg-gray-500 h-6 w-6 ml-2 rounded-md flex items-center justify-center">
                    <Icon icon="mdi:microsoft-excel" className="text-white text-xs" />
                  </div>
                </div>

                <div className="flex items-center gap-2 mt-2">
                  <h1 className="text-white text-2xl font-semibold">
                    {new Date(date).toLocaleDateString("id-ID")}
                  </h1>

                  <div className="relative">
                    <Icon
                      icon="mdi:chevron-down"
                      className="text-white text-2xl cursor-pointer"
                      onClick={() =>
                        document.getElementById("dateInput")?.showPicker()
                      }
                    />

                    <input
                      id="dateInput"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="absolute opacity-0 pointer-events-none"
                    />
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

        {/* TABLE (CENTER) */}
        <div className="flex justify-center mt-10">

          <div className="h-90 w-270 bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-2xl border border-white/50">

            <div className="ml-10 mt-5 flex">

              <Icon icon="mdi:bell-badge" className="text-white text-2xl" />
              <h1 className="text-white ml-2">Pengingat</h1>

            </div>

            <div className="flex items-center justify-center">

              <div className="bg-[#282828] h-8 w-250 mt-5 rounded-md flex items-center justify-center">

                <h1 className="text-white/50 mr-15">Gambar</h1>
                <h1 className="text-white/50 ml-15">Nama Barang</h1>
                <h1 className="text-white/50 ml-30">Kuantitas</h1>
                <h1 className="text-white/50 ml-35">Kategori</h1>
                <h1 className="text-white/50 ml-35">Status ⟨ ⟩</h1>

              </div>

            </div>

            {/* LIST BARANG (SCROLL) */}
            <div className="mt-3 ml-10 h-55 w-250 overflow-y-auto pr-2 
                [&::-webkit-scrollbar]:hidden 
                [-ms-overflow-style:'none'] 
                [scrollbar-width:'none']">

              {/* barang 1 */}
              <div className="bg-[#282828] h-20 w-full mb-3 rounded-md flex items-center">
                <Image src={koperb} alt="koperb" className="h-20 w-30 rounded-l-md object-cover" />
                <h1 className="text-white ml-28">Koper Bagasi</h1>
                <h1 className="text-white ml-33">20 Item</h1>
                <h1 className="text-white ml-35">Tas & Koper</h1>
                <div className="bg-gradient-to-b from-red-600 to-red-800 h-10 w-30 rounded-md flex items-center justify-center ml-23">
                  <h1 className="text-white">Bahaya</h1>
                </div>
              </div>

              {/* barang 2 */}
              <div className="bg-[#282828] h-20 w-full mb-3 rounded-md flex items-center">
                <Image src={baju} alt="baju" className="h-20 w-30 rounded-l-md object-cover" />
                <h1 className="text-white ml-15">Seragam Jamaah Al Hajj</h1>
                <h1 className="text-white ml-22">20 Item</h1>
                <h1 className="text-white w-50 text-center ml-20">Pakaian & Perlengkapan Ibadah</h1>
                <div className="bg-gradient-to-b from-orange-600 to-orange-800 h-10 w-30 rounded-md flex items-center justify-center ml-12">
                  <h1 className="text-white">Peringatan</h1>
                </div>
              </div>

              {/* barang 3 */}
              <div className="bg-[#282828] h-20 w-full mb-3 rounded-md flex items-center">
                <Image src={bantal} alt="bantal" className="h-20 w-30 rounded-l-md object-cover" />
                <h1 className="text-white ml-23">Bantal Leher Al Hajj</h1>
                <h1 className="text-white ml-25">100 Item</h1>
                <h1 className="text-white w-50 text-center ml-20">Pakaian & Perlengkapan Ibadah</h1>
                <div className="bg-gradient-to-b from-green-600 to-green-800 h-10 w-30 rounded-md flex items-center justify-center ml-12">
                  <h1 className="text-white">Aman</h1>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
          <div className="bg-[#1a1a1a] rounded-2xl px-10 py-6 text-center border border-white/20">

            <h1 className="text-white text-lg">
              Apakah anda <span className="font-semibold">yakin untuk Keluar?</span>
            </h1>

            <div className="flex justify-center gap-5 mt-5">
              {/* tidak */}
              <button
                onClick={() => setShowModal(false)}
                className="bg-red-600 px-6 py-2 rounded-lg text-white cursor-pointer"
              >
                Tidak
              </button>

              {/* iya */}
              <button
                onClick={() => router.push("/")}
                className="bg-green-600 px-6 py-2 rounded-lg text-white cursor-pointer"
              >
                Ya
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}