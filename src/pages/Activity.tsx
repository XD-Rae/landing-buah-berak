import React, { useState, useEffect } from "react";
import { Calendar, ChevronRight, MapPin } from "lucide-react";
import { eventAPI } from "../services/api";
import { Event } from "../types";
import { usePublicCampusData } from "../contexts/PublicDataContext";
import KegiatanDetail from "../components/KegiatanDetail";

const ActivityPage = () => {
  const [activity, setActivity] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedKegiatan, setSelectedKegiatan] = useState<Event | null>(null);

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
        setError("Gagal memuat data kegiatan");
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

  // Urutkan berdasarkan tanggal terbaru
  const latestEvents = [...events].sort(
    (a, b) =>
      new Date(b.tanggal).getTime() - new Date(a.tanggal).getTime()
  );

  return (
    <div className="pt-16 bg-gray-50 min-h-screen">
      <div className="py-8 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-block px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium mb-4">
              Kegiatan Terbaru
            </span>

            <h2 className="text-3xl font-bold text-gray-900">
              Aktivitas Desa
            </h2>

            <p className="mt-4 text-lg text-gray-600">
              Berbagai kegiatan terbaru yang dilaksanakan di Desa Buah Berak
            </p>
          </div>

          {/* Grid Berita */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {latestEvents.map((event) => (
              <div
                key={event._id}
                onClick={() => setSelectedKegiatan(event)}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                {/* Foto */}
                <div className="relative overflow-hidden">
                  <img
                    src={event.foto}
                    alt={event.nama}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                  {/* Jenis */}
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full">
                      {event.jenis || "Kegiatan"}
                    </span>
                  </div>

                  {/* Label New */}
                  <div className="absolute top-4 right-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                    New
                  </div>
                </div>

                {/* Konten */}
                <div className="p-5">

                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {event.nama}
                  </h3>

                  <div className="flex items-center text-gray-600 text-sm mb-2">
                    <Calendar className="h-4 w-4 mr-2 text-blue-600" />
                    {event.tanggal}
                  </div>

                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="h-4 w-4 mr-2 text-red-500" />
                    {event.lokasi}
                  </div>

                  <div className="mt-5 flex justify-end items-center text-blue-600 font-medium">
                    <span>Lihat Selengkapnya</span>

                    <ChevronRight className="ml-1 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>

      {/* Modal Detail */}
      {selectedKegiatan && (
        <KegiatanDetail
          kegiatan={selectedKegiatan}
          onClose={() => setSelectedKegiatan(null)}
        />
      )}
    </div>
  );
};

export default ActivityPage;