import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { anyaman } from '../data/programData';
import { Users, MapPin, Phone, Calendar, ShoppingBag } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

// Data Profil UMKM (Isi deskripsi sesuai data riil desa)
const profileUmkm = [
  {
    name: 'Nama Pemilik UMKM',
    description: 'Ibu Nuryanti', // Ganti dengan nama pemilik asli
    icon: Users,
  },
  {
    name: 'Alamat UMKM',
    description: 'Desa Buah Berak, Kec. Kalianda, Kab. Lampung Selatan',
    icon: MapPin,
  },
  {
    name: 'Nomor Telepon / WA',
    description: '+62 812-3456-7890', // Ganti dengan nomor telepon asli
    icon: Phone,
    isPhone: true,
  },
  {
    name: 'Tahun Berdiri',
    description: '2018', // Ganti dengan tahun berdiri asli
    icon: Calendar,
  },
];

const Anyaman = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-screen">
      {/* Header Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block px-3.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold tracking-wide uppercase mb-3 border border-blue-200">
            Profil UMKM Desa
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Kerajinan Anyaman Lidi
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-600">
            Anyaman Lidi adalah kerajinan tangan tradisional yang memanfaatkan lidi kelapa berkualitas tinggi, dianyam secara teliti menjadi berbagai produk fungsional seperti piring, keranjang, hingga dekorasi rumah yang estetis dan ramah lingkungan.
          </p>
        </div>

        {/* Informasi Pemilik & Kontak */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {profileUmkm.map((item) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div>
                <div className="flex items-center gap-x-3 mb-3">
                  <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                    {item.name}
                  </h3>
                </div>
                <p className="text-lg font-bold text-gray-900 mt-2">
                  {item.description || '-'}
                </p>
              </div>

              {/* Tombol Aksi Opsional jika tipe Nomor Telepon */}
              {item.isPhone && item.description && (
                <a
                  href={`https://wa.me/${item.description.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 text-xs font-medium text-emerald-700 bg-emerald-50 py-2 px-3 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  Hubungi via WhatsApp
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Galeri / Katalog Produk Carousel */}
      <div className="mt-20 py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <ShoppingBag className="h-6 w-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Katalog Produk</h2>
            </div>
            <p className="text-sm text-gray-500">
              Pilihan produk olahan Anyaman Lidi hasil karya warga Desa
            </p>
          </div>

          <Swiper
            effect={'coverflow'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            coverflowEffect={{
              rotate: 30,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false,
            }}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            modules={[EffectCoverflow, Pagination, Autoplay]}
            className="w-full py-6"
          >
            {anyaman.map((item) => (
              <SwiperSlide
                key={item.id}
                className="w-[280px] sm:w-[360px] bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
              >
                <div className="h-60 sm:h-64 overflow-hidden">
                  <img
                    src={item.foto}
                    alt={item.nama}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {item.nama}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed">
                    {item.deskripsi}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default Anyaman;