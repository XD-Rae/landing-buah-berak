import React from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, X } from "lucide-react";
import { Event } from "../types";

interface KegiatanDetailProps {
  Informasi: Event;
  onClose: () => void;
}

const KegiatanDetail: React.FC<KegiatanDetailProps> = ({
  Informasi,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 30 }}
        transition={{ duration: 0.3 }}
        className="bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto rounded-3xl shadow-2xl"
      >
        {/* ================= HERO ================= */}
        <div className="relative h-[380px] overflow-hidden">
          <img
            src={Informasi.foto}
            alt={Informasi.nama}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 h-11 w-11 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/40 transition"
          >
            <X className="text-white" />
          </button>

          {/* Badge */}
          {Informasi.jenis && (
            <div className="absolute top-6 left-6">
              <span className="px-5 py-2 bg-blue-600 text-white rounded-full font-semibold shadow-lg">
                {Informasi.jenis}
              </span>
            </div>
          )}

          {/* Judul */}
          <div className="absolute bottom-8 left-8 right-8">
            <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              {Informasi.nama}
            </h1>

            <div className="flex flex-wrap gap-4 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-white">
                <Calendar size={18} />
                <span>{Informasi.tanggal}</span>
              </div>

              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md text-white">
                <MapPin size={18} />
                <span>{Informasi.lokasi}</span>
              </div>
            </div>
          </div>
        </div>

        {/* ================= CONTENT ================= */}
        <div className="px-8 md:px-12 py-10">

          {/* Deskripsi */}
          <div className="mb-10">
            <div className="border-l-4 border-blue-600 pl-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Deskripsi
              </h2>
              <p className="text-gray-500">
                Informasi lengkap mengenai Informasi.
              </p>
            </div>

            <div className="prose prose-lg max-w-none text-gray-700 leading-8 whitespace-pre-line">
              {Informasi.deskripsi}
            </div>
          </div>

          {/* Overview */}
          {Informasi.detailContent?.overview && (
            <div className="bg-slate-50 rounded-2xl border p-6 mb-8 shadow-sm">
              <h3 className="text-xl font-bold mb-4 text-gray-900">
                Overview
              </h3>

              <div className="prose max-w-none whitespace-pre-line">
                {Informasi.detailContent.overview}
              </div>
            </div>
          )}

          {/* Sessions */}
          {Informasi.detailContent?.sessions && (
            <div className="bg-slate-50 rounded-2xl border p-6 mb-8 shadow-sm">
              <h3 className="text-xl font-bold mb-5 text-gray-900">
                Sesi Informasi
              </h3>

              <ul className="space-y-4">
                {Informasi.detailContent.sessions.map((session, index) => (
                  <li
                    key={index}
                    className="flex items-start text-gray-700"
                  >
                    <div className="mt-2 h-3 w-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 mr-4 flex-shrink-0" />

                    <span className="leading-7 whitespace-pre-line">
                      {session}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Equipment */}
          {Informasi.detailContent?.equipment && (
            <div className="bg-slate-50 rounded-2xl border p-6 mb-8 shadow-sm">
              <h3 className="text-xl font-bold mb-5 text-gray-900">
                Peralatan yang Harus Dibawa
              </h3>

              <ul className="space-y-4">
                {Informasi.detailContent.equipment.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start text-gray-700"
                  >
                    <div className="mt-2 h-3 w-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 mr-4 flex-shrink-0" />

                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* ================= FOOTER ================= */}
        {Informasi.link && (
          <div className="sticky bottom-0 bg-white border-t px-8 py-5">
            <a
              href={Informasi.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition"
            >
              Daftar Sekarang
            </a>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default KegiatanDetail;