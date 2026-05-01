"use client";

import { useState } from "react";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";

import Image from "next/image";
import Link from "next/link";

import bgImage from "../Assets/bgalhajj.png";
import Logoalhajj from "../Assets/Logoalhajj.png";
import PP from "../Assets/pp.jpg";

export default function Page() {
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [items, setItems] = useState([]);
  const [activeMenu, setActiveMenu] = useState(null);

  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-x-hidden">

      {/* Background */}
      <Image src={bgImage} alt="bg" fill className="object-cover -z-10" />

      <div className="relative z-10">

        {/* Navbar */}
        <div className="mt-20 flex px-20 items-center">
          <Image src={Logoalhajj} alt="Logo" className="h-12 w-auto" />
          <h1 className="text-xl ml-auto text-white">Admin</h1>
          <img src={PP.src} className="h-10 rounded-full ml-3" />

          <div
            onClick={() => setShowModal(true)}
            className="bg-red-600 h-10 w-10 flex items-center justify-center ml-5 rounded cursor-pointer">
            <Icon icon="mdi:exit-to-app" className="text-white text-2xl" />
          </div>
        </div>

        {/* NAV */}
        <div className="flex items-center justify-center mt-10 gap-5">

          <Link href="/dasboard">
            <div className="h-10 w-[200px] flex items-center justify-center cursor-pointer">
              <Icon icon="mdi:view-dashboard" className="text-white text-xl" />
              <h1 className="text-white ml-3">Dashboard</h1>
            </div>
          </Link>

          <Link href="/administrasi">
            <div className="h-10 w-[200px] flex items-center justify-center cursor-pointer">
              <Icon icon="mdi:file-document-outline" className="text-white text-xl" />
              <h1 className="text-white ml-3">Administrasi</h1>
            </div>
          </Link>

          <Link href="/inventori">
            <div className="bg-[#171717] h-10 w-[200px] border border-white/50 rounded-xl flex items-center justify-center cursor-pointer">
              <Icon icon="mdi:archive" className="text-white text-xl" />
              <h1 className="text-white ml-3">Inventaris</h1>
            </div>
          </Link>

        </div>

        {/* TOP */}
        <div className="flex items-center justify-center mt-8 gap-5">

          <div
            onClick={() => setShowAddModal(true)}
            className="bg-gradient-to-b from-green-600 to-green-800 border border-white/50 rounded-md h-10 w-20 flex items-center justify-center cursor-pointer">
            <Icon icon="mdi:plus" className="text-white text-2xl" />
          </div>

          <div className="bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-md border border-white/50 h-10 w-215 flex items-center px-5">
            <h1 className="text-white/80">Cari Barang</h1>
            <Icon icon="mdi:magnify" className="text-white text-2xl ml-auto" />
          </div>

          <div className="bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-md border border-white/50 h-10 w-24 flex items-center justify-center cursor-pointer">
            <h1 className="text-white">
              Filter <span className="text-[10px] ml-2">▼</span>
            </h1>
          </div>

        </div>

        {/* BOX */}
        <div className="flex justify-center mt-5 mb-10 ">
          <div className="h-130 w-270 bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-2xl border border-white/50 flex flex-col">

            <div className="flex ml-10 mt-5">
              <Icon icon="mdi:bell-badge" className="text-white text-2xl" />
              <h1 className="text-white ml-3">Peringatan</h1>

              <div className="bg-gray-500 h-8 w-25 flex items-center justify-center text-center rounded-md -mt-1 ml-auto mr-10">
                <Icon icon="mdi:microsoft-excel" className="text-white text-2xl" />
                <h1 className="text-white ml-1">Eksport</h1>
              </div>
            </div>

            <div className="bg-white/10 rounded-md h-8 w-250 flex items-center  text-center ml-10 mt-3">
              <h1 className="text-white/50 ml-8">Gambar</h1>
              <h1 className="text-white/50 ml-32">Nama Barang</h1>
              <h1 className="text-white/50 ml-32">Kuantitas</h1>
              <h1 className="text-white/50 ml-35">Kategori</h1>
              <h1 className="text-white/50 ml-35">Status ⟨ ⟩</h1>
            </div>

            {/* LIST */}
            <div className="px-10 mt-5 hide-scrollbar">

              {items.map((item) => (
                <div key={item.id} className="bg-[#282828] h-20 w-full mb-3 rounded-md flex items-center text-white relative overflow-visible">

                  <div className="flex items-center gap-4">
                    <div className="h-20 w-30 rounded-l-md object-cover overflow-hidden bg-gray-700 flex items-center justify-center">
                      {item.image ? (
                        <img src={item.image} className="w-full h-full object-cover" />
                      ) : (
                        <Icon icon="mdi:image" />
                      )}
                    </div>

                  </div>

                  <div className="w-50 ml-16 flex items-center justify-center">
                    <p className="text-white">{item.name}</p>
                  </div>

                  <div className="ml-5 w-40 ml-10 flex items-center justify-center">
                  <p>{item.stok} Item</p>
                  </div>



                  <p className="text-white text-center ml-10 w-55">{item.kategori}</p>

                  <div className="flex items-center gap-3 relative ml-10">

                    <span className={`px-3 py-1 rounded ${item.status === "aman"
                      ? "bg-green-600"
                      : item.status === "peringatan"
                        ? "bg-yellow-600"
                        : "bg-red-600"
                      }`}>
                      {item.status}
                    </span>

                    {/* ⋮ */}
                    <div
                      onClick={() =>
                        setActiveMenu(activeMenu === item.id ? null : item.id)
                      }
                      className="cursor-pointer text-2xl"
                    >
                      <Icon icon="mdi:dots-vertical" />
                    </div>

                    {/* POPUP */}
                    {activeMenu === item.id && (
                      <div className="absolute right-4 top-full mt-2 bg-[#2a2a2a] p-2 rounded-lg flex gap-2 z-[9999] shadow-lg border border-white/10">

                        {/* DELETE */}
                        <div
                          onClick={() => {
                            setItems(items.filter(i => i.id !== item.id));
                            setActiveMenu(null);
                          }}
                          className="bg-red-600 p-2 rounded cursor-pointer"
                        >
                          <Icon icon="mdi:trash-can" />
                        </div>

                        {/* EDIT */}
                        <div
                          onClick={() => {
                            const newStock = prompt("Edit stok:", item.stok);
                            if (newStock) {
                              setItems(items.map(i => {
                                if (i.id === item.id) {
                                  const stokBaru = Number(newStock);
                                  const statusBaru = getStatus(
                                    stokBaru,
                                    i.batasBahaya,
                                    i.batasPeringatan
                                  );
                                  return { ...i, stok: stokBaru, status: statusBaru };
                                }
                                return i;
                              }));
                            }
                            setActiveMenu(null);
                          }}
                          className="bg-gray-500 p-2 rounded cursor-pointer"
                        >
                          <Icon icon="mdi:pencil" />
                        </div>

                      </div>
                    )}

                  </div>

                </div>
              ))}

            </div>

          </div>
        </div>

      </div>

      {/* MODAL TAMBAH */}
      {showAddModal && (
        <AddModal
          onClose={() => setShowAddModal(false)}
          onAdd={(data) => setItems(prev => [...prev, data])}
        />
      )}

    </div>
  );
}

/* STATUS */
function getStatus(stok, bahaya, peringatan) {
  if (stok <= bahaya) return "bahaya";
  if (stok <= peringatan) return "peringatan";
  return "aman";
}

/* MODAL TAMBAH */
function AddModal({ onClose, onAdd }) {
  const [openKategori, setOpenKategori] = useState(false);
  const [openUkuran, setOpenUkuran] = useState(false);

  const [form, setForm] = useState({
    name: "",
    ukuran: "",
    kategori: "",
    stok: "",
    batasBahaya: 10,
    batasPeringatan: 30,
    image: null,
  });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, image: URL.createObjectURL(file) });
    }
  };

  const handleSubmit = () => {
    const status = getStatus(
      Number(form.stok),
      Number(form.batasBahaya),
      Number(form.batasPeringatan)
    );

    onAdd({ id: Date.now(), ...form, status });
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50 overflow-hidden">
      <div className="bg-[#1a1a1a] rounded-xl border border-white/50 w-210 h-140 text-white">

        {/* UPLOAD */}
        <div className="flex">


          {/* bagian kiri */}
          <div className="ml-10 mt-10">

            <label className="w-40 h-50 border border-white/40 rounded-xl ml-14 flex items-center justify-center cursor-pointer mb-4">
              {form.image ? (
                <img src={form.image} className="w-full h-full object-cover rounded-xl" />
              ) : (

                <Icon icon="mdi:camera" className="text-4xl text-white/70" />
              )}
              <input type="file" hidden onChange={handleImage} />
            </label>

            <div className="bg-white/10 rounded-md h-10 w-70 items-center flex">
              <Icon icon="mdi:archive" className="text-white text-2xl ml-3" />
              <h1 className="text-white ml-2">Detail Produk</h1>
            </div>

          </div>

          {/* bagian kanan */}
          <div className="bg-[#222] w-115 h-110 ml-5 mt-10 rounded-xl p-5 flex flex-col gap-4">

            {/* NAMA */}
            <div className="flex items-center justify-between">
              <h1 className="text-white">Nama Produk</h1>

              <input
                placeholder="Nama Produk"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-50 p-2 bg-white/10 rounded"
              />
            </div>

            {/* kategori */}
            <div className="flex items-center justify-between">
              <h1>Kategori</h1>

              <div className="relative w-50">
                <div
                  onClick={() => {
                    setOpenKategori(!openKategori);
                    setOpenUkuran(false);
                  }}
                  className="w-50 p-2 bg-white/10 rounded cursor-pointer flex justify-between"
                >
                  {form.kategori || "Pilih"}
                  <Icon icon="mdi:chevron-down" />
                </div>

                {openKategori && (
                  <ul className="absolute w-50 bg-[#2a2a2a] mt-1 rounded z-50">
                    <li
                      onClick={() => {
                        setForm({ ...form, kategori: "Tas & Koper" });
                        setOpenKategori(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      Tas & Koper
                    </li>
                    <li
                      onClick={() => {
                        setForm({ ...form, kategori: "Pakaian & Perlengkapan Ibadah" });
                        setOpenKategori(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      Pakaian & Perlengkapan Ibadah
                    </li>
                    <li
                      onClick={() => {
                        setForm({ ...form, kategori: "Peralatan" });
                        setOpenKategori(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      Peralatan
                    </li>
                  </ul>
                )}
              </div>
            </div>

            {/* ukuran */}
            <div className="flex items-center justify-between">
              <h1>Ukuran</h1>

              <div className="relative w-50">
                <div
                  onClick={() => {
                    setOpenUkuran(!openUkuran);
                    setOpenKategori(false);
                  }}
                  className="w-50 p-2 bg-white/10 rounded cursor-pointer flex justify-between"
                >
                  {form.ukuran || "Pilih"}
                  <Icon icon="mdi:chevron-down" />
                </div>

                {openUkuran && (
                  <ul className="absolute w-50 bg-[#2a2a2a] mt-1 rounded z-50">
                    <li
                      onClick={() => {
                        setForm({ ...form, ukuran: "S" });
                        setOpenUkuran(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      S
                    </li>
                    <li
                      onClick={() => {
                        setForm({ ...form, ukuran: "M" });
                        setOpenUkuran(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      M
                    </li>
                    <li
                      onClick={() => {
                        setForm({ ...form, ukuran: "L" });
                        setOpenUkuran(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      L
                    </li>
                    <li
                      onClick={() => {
                        setForm({ ...form, ukuran: "XL" });
                        setOpenUkuran(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      XL
                    </li>
                    <li
                      onClick={() => {
                        setForm({ ...form, ukuran: "-" });
                        setOpenUkuran(false);
                      }}
                      className="p-2 hover:bg-gray-700 cursor-pointer"
                    >
                      -
                    </li>
                  </ul>
                )}
              </div>
            </div>

            {/* STOK */}
            <div className="flex items-center justify-between">
              <h1 className="text-white">Jumlah Stok</h1>

              <input
                placeholder="Stok"
                onChange={(e) => setForm({ ...form, stok: e.target.value })}
                className="w-50 p-2 bg-white/10 rounded"
              />
            </div>

            {/* BATAS BAHAYA */}
            <div className="flex items-center justify-between">

              <div className="bg-gradient-to-b from-red-600 to-red-800 h-10 w-33 flex items-center justify-center text-center rounded-md ml-auto mr-2">
                <h1 className="text-white">Bahaya</h1>
              </div>
              <input
                onChange={(e) => setForm({ ...form, batasBahaya: e.target.value })}
                className="w-15 p-2 bg-white/10 rounded"
              />
            </div>

            {/* BATAS PERINGATAN */}
            <div className="flex items-center justify-between">
              <h1 className="text-white -mt-14">Status</h1>

              <div className="bg-gradient-to-b from-orange-600 to-orange-800 h-10 w-33 flex items-center justify-center text-center rounded-md ml-auto mr-2">
                <h1 className="text-white">Peringatan</h1>
              </div>
              <input
                onChange={(e) => setForm({ ...form, batasPeringatan: e.target.value })}
                className="w-15 p-2 bg-white/10 rounded"
              />
            </div>

          </div>

        </div>

        <div className="flex gap-5 ml-62 mt-5">
          <button onClick={onClose}
            className="bg-red-500 h-8 w-40 rounded text-white cursor-pointer"
          >Batal</button>
          <button onClick={handleSubmit}
            className="bg-green-500 h-8 w-40 rounded text-white cursor-pointer"
          >Tambah</button>
        </div>

      </div>
    </div>
  );
}