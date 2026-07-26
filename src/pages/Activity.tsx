import React, { useState, useEffect } from "react";
import { Calendar, ChevronRight, MapPin, Tag, Layers } from "lucide-react";
import { eventAPI } from "../services/api";
import { Event } from "../types";
import { usePublicCampusData } from "../contexts/PublicDataContext";
import KegiatanDetail from "../components/KegiatanDetail";

// List kategori/jenis informasi sesuai permintaan
const CATEGORIES = [
  "Semua",
  "Gotong Royong",
  "Kerja Bakti",
  "Rapat",
  "Pelatihan",
  "Senam",
  "Posyandu",
  "PKK",
  "Dana Desa",
  "Lainnya",
];

const ActivityPage = () => {
  const [activity, setActivity] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedKegiatan, setSelectedKegiatan] = useState<Event | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  const { events } = usePublicCampusData();

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchData = async () => {
      try {
        const data = await eventAPI.getAll();
        setActivity(data);
        setError(null);
      } catch (err) {
        console.error(err);
        setError("Gagal memuat data Informasi");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  // Menggabungkan data & urutkan berdasarkan tanggal terbaru
  const sourceEvents = events && events.length > 0 ? events : activity;
  const latestEvents = [...sourceEvents].sort(
    (a, b) => new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
  );

  // Kategori aktif (tanpa pilihan "Semua") untuk rendering section terpisah
  const activeCategories =
    selectedCategory === "Semua"
      ? CATEGORIES.filter((cat) => cat !== "Semua")
      : [selectedCategory];

  return (
    <div className="pt-16 bg-gray-50 min-h-screen">
      <div className="py-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center mb-8">
            <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              Informasi Terbaru
            </span>

            <h2 className="text-3xl font-bold text-gray-900">
              Informasi Desa Buah Berak
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              Jelajahi berbagai kegiatan dan pengumuman berdasarkan kategori
            </p>
          </div>

          {/* Filter Tab Kategori */}
          <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Daftar Informasi Per Jenis / Kategori */}
          <div className="space-y-12">
            {activeCategories.map((category) => {
              // Filter event berdasarkan jenis
              const categoryEvents = latestEvents.filter(
                (event) =>
                  (event.jenis || "Lainnya").toLowerCase() ===
                  category.toLowerCase()
              );

              // Jika sedang memfilter spesifik kategori dan datanya kosong
              if (selectedCategory !== "Semua" && categoryEvents.length === 0) {
                return (
                  <div
                    key={category}
                    className="bg-white rounded-2xl p-8 text-center border border-gray-100 shadow-sm"
                  >
                    <Layers className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                    <h3 className="text-lg font-semibold text-gray-700">
                      Belum ada informasi untuk "{category}"
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      Informasi untuk kategori ini akan ditampilkan di sini jika sudah tersedia.
                    </p>
                  </div>
                );
              }

              // Sembunyikan section kategori jika mode "Semua" dan datanya kosong
              if (categoryEvents.length === 0) return null;

              return (
                <section
                  key={category}
                  className="bg-white/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm"
                >
                  {/* Judul Kategori */}
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                        <Tag className="h-5 w-5" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800">
                        {category}
                      </h3>
                      <span className="bg-gray-200 text-gray-700 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                        {categoryEvents.length}
                      </span>
                    </div>
                  </div>

                  {/* Grid Card per Kategori */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categoryEvents.map((event) => (
                      <div
                        key={event._id}
                        onClick={() => setSelectedKegiatan(event)}
                        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col justify-between border border-gray-100"
                      >
                        <div>
                          {/* Gambar */}
                          <div className="relative overflow-hidden">
                            <img
                              src={event.foto}
                              alt={event.nama}
                              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                            {/* Jenis Label */}
                            <div className="absolute bottom-3 left-3">
                              <span className="bg-white/20 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-medium border border-white/30">
                                {event.jenis || "Informasi"}
                              </span>
                            </div>

                            {/* Label New */}
                            <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                              New
                            </div>
                          </div>

                          {/* Konten */}
                          <div className="p-5">
                            <h4 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                              {event.nama}
                            </h4>

                            <div className="flex items-center text-gray-600 text-sm mb-2">
                              <Calendar className="h-4 w-4 mr-2 text-blue-600 flex-shrink-0" />
                              <span>{event.tanggal}</span>
                            </div>

                            <div className="flex items-center text-gray-600 text-sm">
                              <MapPin className="h-4 w-4 mr-2 text-red-500 flex-shrink-0" />
                              <span className="line-clamp-1">{event.lokasi}</span>
                            </div>
                          </div>
                        </div>

                        {/* Footer Card */}
                        <div className="px-5 pb-5 pt-2 flex justify-end items-center text-blue-600 font-medium text-sm">
                          <span>Lihat Selengkapnya</span>
                          <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </div>
      </div>

      {/* Modal Detail */}
      {selectedKegiatan && (
        <KegiatanDetail
          Informasi={selectedKegiatan}
          onClose={() => setSelectedKegiatan(null)}
        />
      )}
    </div>
  );
};

export default ActivityPage;