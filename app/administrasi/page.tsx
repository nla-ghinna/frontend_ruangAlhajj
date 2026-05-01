"use client";

import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import bgImage from "../Assets/bgalhajj.png";
import Logoalhajj from "../Assets/Logoalhajj.png";
import PP from "../Assets/pp.jpg";

export default function Page() {
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showTambahModal, setShowTambahModal] = useState(false);

  const [dataJemaah, setDataJemaah] = useState([]);

  const [selectedData, setSelectedData] = useState(null);

  const [foto, setFoto] = useState(null);

  

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFoto(url);
    }
  };

  // ✅ TAMBAHAN TAB (tidak menghapus apapun)
  const [activeTab, setActiveTab] = useState("identitas");

  const [formData, setFormData] = useState({
    nama: "",
    tempatTanggalLahir: "",
    nik: "",
    jk: "",
    ttl: "",
    alamat: "",
    pekerjaan: "",
    status: "",
    pendidikan: "",
    namaAyah: "",
    // tambahan
    noPaspor: "",
    kantorPenerbit: "",
    tanggalTerbit: "",
    tanggalHabisW: "",
    bpjs: "",
    // paket
    paket: "",
    formatKamar: "",
    catatan: "",
    relasi: "",
    fasilitas: "",
    tanggalKeberangkatan: "",
    permintaanKhusus: "",
    sabuk: "",
    seragam: "",
    mukenah: "",
    kainIhram: "",
    coverKoper: ""

  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const [pekerjaan, setPekerjaan] = useState("");

  const router = useRouter();

  return (
    <div className="relative min-h-screen overflow-hidden">

      <Image src={bgImage} alt="Background" fill priority className="object-cover -z-10" />

      <div className="relative z-10">

        {/* Navbar */}
        <div className="mt-20 flex px-20 items-center">
          <Image src={Logoalhajj} alt="Logo" className="h-12 w-auto" />
          <h1 className="text-xl ml-auto text-white">Admin</h1>
          <img src={PP.src} alt="pp" className="h-10 rounded-full ml-3" />

          <div
            onClick={() => setShowLogoutModal(true)}
            className="bg-red-600 h-10 w-10 rounded-md flex items-center justify-center ml-5 cursor-pointer"
          >
            <Icon icon="mdi:exit-to-app" className="text-white text-2xl" />
          </div>
        </div>

        {/* Nav */}
        <div className="flex items-center justify-center mt-10 gap-5">
          <Link href="/dasboard">
            <div className="h-10 w-[200px] flex items-center justify-center cursor-pointer">
              <Icon icon="mdi:view-dashboard" className="text-white text-xl" />
              <h1 className="text-white ml-3">Dashboard</h1>
            </div>
          </Link>

          <Link href="/administrasi">
            <div className="bg-[#171717] border border-white/50 rounded-xl h-10 w-[200px] flex items-center justify-center cursor-pointer">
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

        {/* tambah,cari jemaah, filter */}
        <div className="flex items-center justify-center mt-8 gap-5">

          <div
            onClick={() => setShowTambahModal(true)}
            className="bg-gradient-to-b from-green-600 to-green-800 border border-white/50 rounded-md h-10 w-20 flex items-center justify-center cursor-pointer"
          >
            <Icon icon="mdi:plus" className="text-white text-2xl" />
          </div>

          <div className="bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-md border border-white/50 h-10 w-215 flex items-center px-5">
            <h1 className="text-white/80">Cari Jemaah</h1>
            <Icon icon="mdi:magnify" className="text-white text-2xl ml-auto" />
          </div>

          <div className="bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-md border border-white/50 h-10 w-24 flex items-center justify-center cursor-pointer">
            <h1 className="text-white">
              Filter <span className="text-[10px] ml-2">▼</span>
            </h1>
          </div>
        </div>

        <div className="flex justify-center mt-5">
          <div className="h-130 w-270 bg-gradient-to-b from-[#171717] via-[#171717] to-[#282828] rounded-2xl border border-white/50"></div>
        </div>

      </div>

      {/* ================= MODAL TAMBAH ================= */}
      {showTambahModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/10 backdrop-blur-sm z-50">

          <div className="bg-[#1a1a1a] rounded-xl h-135 w-200 border border-white/50">

            <div className="flex">

              {/* kiri */}
              <div className="ml-5 mt-5">

                <div className="w-40 ml-20 border border-white/20 rounded-xl flex items-center justify-center h-50 relative overflow-hidden cursor-pointer">

                  {/* INPUT FILE (hidden) */}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFotoChange}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />

                  {/* JIKA BELUM ADA FOTO */}
                  {!foto && (
                    <Icon icon="mdi:camera" className="text-white text-3xl" />
                  )}

                  {/* JIKA SUDAH ADA FOTO */}
                  {foto && (
                    <img
                      src={foto}
                      alt="preview"
                      className="w-full h-full object-cover"
                    />
                  )}

                </div>

                {/* identitas */}
                <div
                  onClick={() => setActiveTab("identitas")}
                  className={`h-10 w-80 mt-5 flex items-center cursor-pointer ${activeTab === "identitas" ? "bg-white/10 rounded-md" : ""}`}
                >
                  <Icon icon="mdi:person" className="text-white text-2xl ml-3" />
                  <h1 className="text-white ml-2">Identitas Pribadi</h1>
                </div>

                {/* paspor */}
                <div
                  onClick={() => setActiveTab("paspor")}
                  className={`h-10 w-80 mt-2 flex items-center cursor-pointer ${activeTab === "paspor" ? "bg-white/10 rounded-md" : ""}`}
                >
                  <Icon icon="mdi:passport" className="text-white text-2xl ml-3" />
                  <h1 className="text-white ml-2">Data Internasional & Paspor</h1>
                </div>

                {/* paket */}
                <div
                  onClick={() => setActiveTab("paket")}
                  className={`h-10 w-80 mt-2 flex items-center cursor-pointer ${activeTab === "paket" ? "bg-white/10 rounded-md" : ""}`}
                >
                  <Icon icon="mdi:airplane" className="text-white text-2xl ml-3" />
                  <h1 className="text-white ml-2">Data Paket & Keberangkatan</h1>
                </div>

              </div>

              {/* kanan */}
              <div className="bg-[#222] h-108 w-105 mt-5 rounded-xl ml-5 overflow-y-auto">

                {/* ================= IDENTITAS (ASLI 100%) ================= */}
                {activeTab === "identitas" && (
                  <>
                  {/* nama */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px]">Nama Ktp</h1>
                      <input
                        type="text"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-21"
                      />
                    </div>
                    {/* tempat dan tanggal lahir */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px] w-10">Tempat,Tanggal Lahir</h1>
                      <input
                        type="text"
                        name="tempatTanggalLahir"
                        value={formData.tempatTanggalLahir}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-30"
                      />
                    </div>
                    {/* nik */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px]">NIK</h1>
                      <input
                        type="text"
                        name="nik"
                        value={formData.nik}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-34"
                      />
                    </div>

                    {/* jenis kelamin */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Jenis Kelamin</h1>
                      <div className="flex gap-6 text-white ml-14">

                        <label className="flex items-center gap-2 cursor-pointer text-[15px]">
                          <input
                            type="radio"
                            name="jk"
                            value="Laki-laki"
                            checked={formData.jk === "Laki-laki"}
                            onChange={handleChange}
                          />
                          <span>Laki Laki</span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer text-[15px]">
                          <input
                            type="radio"
                            name="jk"
                            value="Perempuan"
                            checked={formData.jk === "Perempuan"}
                            onChange={handleChange}
                          />
                          <span>Perempuan</span>
                        </label>

                      </div>
                    </div>

                    {/* TTL */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">TTL</h1>
                      <input
                        type="text"
                        name="ttl"
                        value={formData.ttl}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-34"
                      />
                    </div>

                    {/* alamat */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Alamat</h1>
                      <input
                        type="text"
                        name="alamat"
                        value={formData.alamat}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-26"
                      />
                    </div>

                    {/* pekerjaan */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Pekerjaan</h1>
                      <div className="relative w-53 ml-21.5">
                        <select
                          name="pekerjaan"
                          value={formData.pekerjaan || ""}
                          onChange={handleChange}
                          className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                        >
                          <option value="" disabled hidden></option>
                          <option value="quad">PNS</option>
                          <option value="triple">TNI</option>
                          <option value="double">Karyawan BUMN</option>
                          <option value="double">Karyawan Swasta</option>
                          <option value="double">Wiraswasta</option>
                          <option value="double">Pelajar/Mahasiswa</option>
                          <option value="double">Petani/Nelayan</option>
                          <option value="double">Pedagang</option>
                          <option value="double">Pensiunan</option>
                          
                        </select>

                        {/* TULISAN PILIH */}
                        {!formData.pekerjaan && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white">
                            Pilih <span className="text-white text-xs ml-2">▼</span>
                          </div>
                        )}
                      </div>
                    </div>
                    {/* pendidikan */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Pendidikan</h1>
                      <div className="relative w-53 ml-19">
                        <select
                          name="pendidikan"
                          value={formData.pendidikan || ""}
                          onChange={handleChange}
                          className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                        >
                          <option value="" disabled hidden></option>
                          <option value="quad">SD</option>
                          <option value="triple">SLTP</option>
                          <option value="double">SLTA</option>
                          <option value="double">S1</option>
                          <option value="double">S2</option>
                          <option value="double">S3</option>
                          <option value="double">DLL</option>
                        </select>

                        {/* TULISAN PILIH */}
                        {!formData.pendidikan && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white">
                            Pilih <span className="text-white text-xs ml-2">▼</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* status */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Status</h1>
                      <div className="relative w-53 ml-28">
                        <select
                          name="status"
                          value={formData.status || ""}
                          onChange={handleChange}
                          className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                        >
                          <option value="" disabled hidden></option>
                          <option value="quad">Menikah</option>
                          <option value="triple">Belum menikah</option>
                          <option value="double">Cerai hidup</option>
                          <option value="double">Cerai mati</option>
                        </select>

                        {/* TULISAN PILIH */}
                        {!formData.status && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white">
                            Pilih <span className="text-white text-xs ml-2">▼</span>
                          </div>
                        )}
                      </div>
                    </div>
                    {/* nama ayah */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Nama Ayah</h1>
                      <input
                        type="text"
                        name="namaAyah"
                        value={formData.namaAyah}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-18"
                      />
                    </div>
                  </>
                )}

                {/* ================= PASPOR ================= */}
                {activeTab === "paspor" && (
                  <div className="mt-5">

                    {/* nomorpaspor */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px]">Nomor Paspor</h1>
                      <input
                        type="text"
                        name="noPaspor"
                        value={formData.noPaspor}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-13"
                      />
                    </div>
                    {/* kantor penerbit */}
                    <div className="flex items-center ml-6 mt-3">
                      <h1 className="text-white/50 text-[15px]">Kantor Penerbit</h1>
                      <div className="relative w-53 ml-11">
                        <select
                          name="kantorPenerbit"
                          value={formData.kantorPenerbit || ""}
                          onChange={handleChange}
                          className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                        >
                          <option value="" disabled hidden></option>
                          <option value="quad">Quad</option>
                          <option value="triple">Triple</option>
                          <option value="double">Double</option>
                        </select>

                        {/* TULISAN PILIH */}
                        {!formData.kantorPenerbit && (
                          <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white">
                            Pilih <span className="text-white text-xs ml-2">▼</span>
                          </div>
                        )}
                      </div>
                    </div>
                    {/*  tanggal terbit */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px]">Tanggal Terbit</h1>
                      <input
                        type="text"
                        name="tanggalTerbit"
                        value={formData.tanggalTerbit}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-13"
                      />
                    </div>
                    {/* TANGGAL HABIS BERLAKU */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px] w-32">Tanggal Habis Berlaku</h1>
                      <input
                        type="text"
                        name="tanggalHabisW"
                        value={formData.tanggalHabisW}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-8"
                      />
                    </div>
                    {/* BPJS */}
                    <div className="flex items-center ml-6 mt-5">
                      <h1 className="text-white/50 text-[15px] w-32">BPJS</h1>
                      <input
                        type="text"
                        name="BPJS"
                        value={formData.bpjs}
                        onChange={handleChange}
                        className="p-2 w-53 rounded bg-[#323232] text-white ml-8"
                      />
                    </div>

                  </div>
                )}

                {/* ================= PAKET ================= */}
                {activeTab === "paket" && (
                  <div className="overflow-y-auto pr-2 
                [&::-webkit-scrollbar]:hidden 
                [-ms-overflow-style:'none'] 
                [scrollbar-width:'none']">

                    <div className="mt-5">

                      {/* paket */}
                      <div className="flex items-center ml-6 mt-3">
                        <h1 className="text-white/50 text-[15px]">Paket</h1>
                        <div className="relative w-53 ml-29.5">
                          <select
                            name="paket"
                            value={formData.paket || ""}
                            onChange={handleChange}
                            className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                          >
                            <option value="" disabled hidden></option>
                            <option value="quad">Quad</option>
                            <option value="triple">Triple</option>
                            <option value="doble">Doble</option>
                          </select>

                          {/* TANDA ▼ */}
                          {!formData.paket && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white">
                              Pilih<span className="text-white text-xs ml-2">▼</span>
                            </div>
                          )}
                        </div>
                      </div>
                      {/* FORMAT KAMAR */}
                      <div className="flex items-center ml-6 mt-3">
                        <h1 className="text-white/50 text-[15px]">Format Kamar</h1>
                        <div className="relative w-53 ml-13">
                          <select
                            name="formatKamar"
                            value={formData.formatKamar || ""}
                            onChange={handleChange}
                            className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                          >
                            <option value="" disabled hidden></option>
                            <option value="quad">Quad</option>
                            <option value="triple">Triple</option>
                            <option value="double">Double</option>
                          </select>

                          {/* TULISAN PILIH */}
                          {!formData.formatKamar && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white">
                              Pilih <span className="text-white text-xs ml-2">▼</span>
                            </div>
                          )}
                        </div>
                      </div>
                      {/* catatan */}
                      <div className="flex items-center ml-6 mt-5">
                        <h1 className="text-white/50 text-[15px] w-32">Catatan</h1>
                        <input
                          type="text"
                          name="catatan"
                          value={formData.catatan}
                          onChange={handleChange}
                          className="p-2 w-53 rounded bg-[#323232] text-white ml-8"
                        />
                      </div>
                      {/* relasi */}
                      <div className="flex items-center ml-6 mt-5">
                        <h1 className="text-white/50 text-[15px] w-32">Relasi</h1>
                        <input
                          type="text"
                          name="relasi"
                          value={formData.relasi}
                          onChange={handleChange}
                          className="p-2 w-53 rounded bg-[#323232] text-white ml-8"
                        />
                      </div>
                      {/* tanggal keberangkatan */}
                      <div className="flex items-center ml-6 mt-5">

                        <h1 className="text-white/50 text-[15px] w-32">
                          Tanggal Keberangkatan
                        </h1>

                        <div className="relative ml-8 w-53">

                          {/* INPUT */}
                          <input
                            type="date"
                            name="tanggalKeberangkatan"
                            value={formData.tanggalKeberangkatan}
                            onChange={handleChange}
                            className="p-2 w-full rounded bg-[#323232] text-white text-center appearance-none [&::-webkit-calendar-picker-indicator]:opacity-0"
                          />

                          {/* ICON KALENDER PUTIH */}
                          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                            <Icon icon="mdi:calendar-month" className="text-white text-lg" />
                          </div>

                        </div>

                      </div>
                      {/* permintaan khusus */}
                      <div className="flex items-center ml-6 mt-5">
                        <h1 className="text-white/50 text-[15px] w-32">Permintaan Khusus</h1>
                        <input
                          type="text"
                          name="permintaanKhusus"
                          value={formData.permintaanKhusus}
                          onChange={handleChange}
                          className="p-2 w-53 rounded bg-[#323232] text-white ml-8"
                        />
                      </div>
                      {/* sabuk & seragam */}
                      <div className="flex ml-6 mt-3 gap-10">

                        {/* SABUK */}
                        <div className="flex items-center">
                          <h1 className="text-white/50 text-[15px]">Sabuk</h1>

                          <div className="relative w-20 ml-6">

                            <select
                              name="sabuk"
                              value={formData.sabuk || ""}
                              onChange={handleChange}
                              className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                            >
                              <option value="" disabled hidden></option>
                              <option value="xxl">XXL</option>
                              <option value="xl">XL</option>
                              <option value="l">L</option>
                              <option value="m">M</option>
                              <option value="s">S</option>
                            </select>

                            {/* TANDA ▼ */}
                            {!formData.sabuk && (
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white text-xs">
                                ▼
                              </div>
                            )}

                          </div>
                        </div>

                        {/* SERAGAM */}
                        <div className="flex items-center">
                          <h1 className="text-white/50 text-[15px] w-22">Seragam</h1>

                          <div className="relative w-20">

                            <select
                              name="seragam"
                              value={formData.seragam || ""}
                              onChange={handleChange}
                              className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                            >
                              <option value="" disabled hidden></option>
                              <option value="quad">Quad</option>
                              <option value="triple">Triple</option>
                              <option value="doble">Doble</option>
                            </select>

                            {/* TANDA ▼ */}
                            {!formData.seragam && (
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white text-xs">
                                ▼
                              </div>
                            )}

                          </div>
                        </div>

                      </div>
                      {/* mukenah,kain ihkram */}
                      <div className="flex mt-3 gap-10">

                        {/* mukenah */}
                        <div className="flex items-center">
                          <h1 className="text-white/50 text-[15px] ml-5">Mukenah</h1>

                          <div className="relative w-20 ml-1.5">

                            <select
                              name="mukenah"
                              value={formData.mukenah || ""}
                              onChange={handleChange}
                              className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                            >
                              <option value="" disabled hidden></option>
                              <option value="quad">Quad</option>
                              <option value="triple">Triple</option>
                              <option value="doble">Doble</option>
                            </select>

                            {/* TANDA ▼ */}
                            {!formData.mukenah && (
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white text-xs">
                                ▼
                              </div>
                            )}

                          </div>
                        </div>

                        {/* kain ihkram */}
                        <div className="flex items-center">
                          <h1 className="text-white/50 text-[15px]">Kain Ihram</h1>

                          <div className="relative ml-[6px] w-20">
                            <select
                              name="kainIhram"
                              value={formData.kainIhram || ""}
                              onChange={handleChange}
                              className="w-full p-2 rounded bg-[#323232] text-white appearance-none text-center"
                            >
                              <option value="" disabled hidden></option>
                              <option value="quad">Quad</option>
                              <option value="triple">Triple</option>
                              <option value="doble">Doble</option>
                            </select>

                            {/* TANDA ▼ */}
                            {!formData.kainIhram && (
                              <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-white text-xs">
                                ▼
                              </div>
                            )}
                          </div>
                        </div>

                      </div>
                      {/* cover koper */}
                      <div className="flex items-center ml-5 h-20">
                        <h1 className="text-white/50 text-[15px]">Cover Koper</h1>

                        <div className="flex gap-6 text-white ml-14">

                          {/* KABIN */}
                          <label className="flex items-center ml-5 gap-2 cursor-pointer text-[15px]">
                            <input
                              type="checkbox"
                              checked={formData.coverKoper?.includes("Kabin")}
                              onChange={(e) => {
                                let newValue = formData.coverKoper || [];

                                if (e.target.checked) {
                                  newValue = [...newValue, "Kabin"];
                                } else {
                                  newValue = newValue.filter((item) => item !== "Kabin");
                                }

                                setFormData({
                                  ...formData,
                                  coverKoper: newValue,
                                });
                              }}
                            />
                            <span>Kabin</span>
                          </label>

                          {/* BAGASI */}
                          <label className="flex items-center gap-2 cursor-pointer text-[15px]">
                            <input
                              type="checkbox"
                              checked={formData.coverKoper?.includes("Bagasi")}
                              onChange={(e) => {
                                let newValue = formData.coverKoper || [];

                                if (e.target.checked) {
                                  newValue = [...newValue, "Bagasi"];
                                } else {
                                  newValue = newValue.filter((item) => item !== "Bagasi");
                                }

                                setFormData({
                                  ...formData,
                                  coverKoper: newValue,
                                });
                              }}
                            />
                            <span>Bagasi</span>
                          </label>

                        </div>
                      </div>

                    </div>

                  </div>
                )}

              </div>
            </div>

            <div className="flex gap-5 justify-center mt-7">
              <button onClick={() => setShowTambahModal(false)} className="bg-red-500 h-8 w-40 rounded text-white cursor-pointer">
                Batalkan
              </button>
              <button className="bg-green-500 h-8 w-40 rounded text-white cursor-pointer">
                Tambah
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}