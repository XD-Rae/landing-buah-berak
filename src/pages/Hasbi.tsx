import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { hasbi } from '../data/programData';
import { User, MapPin, Phone, Calendar, ExternalLink, ShoppingBag } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const profileUmkm = [
  {
    name: 'Nama Pemilik UMKM',
    description: 'Tubagus Habibi',
    icon: User,
  },
  {
    name: 'Alamat UMKM',
    description: 'Jl. Way Belerang, Jl. Veteran Atas, Sumur Kumbang, Kec. Kalianda, Kab. Lampung Selatan',
    icon: MapPin,
  },
  {
    name: 'Nomor Telepon',
    description: '0813-8771-5916',
    icon: Phone,
    isPhone: true,
  },
  {
    name: 'Tahun Berdiri',
    description: '2020',
    icon: Calendar,
  },
];

const Hasbi = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-screen">
      {/* Profil Header Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block px-3.5 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold tracking-wide uppercase mb-3 border border-blue-200">
            Profil UMKM Desa
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Kerupuk Tahu Bagus Hasby
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-600">
            Kerupuk Tahu Bagus Hasby adalah usaha mikro kecil menengah (UMKM) yang bergerak di bidang produksi kerupuk tahu dengan cita rasa yang khas, renyah, dan berkualitas tinggi. Kami berkomitmen untuk menyajikan produk olahan tahu terbaik bagi masyarakat.
          </p>
          
          <div className="mt-8 flex justify-center">
            <a
              href="https://visits.id/kerupuktahubagushasby"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-700 transition-all hover:shadow-lg"
            >
              <span>Kunjungi Website Resmi</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Informasi Detail UMKM Grid */}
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
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    {item.name}
                  </h3>
                </div>
                <p className="text-base font-bold text-gray-900 mt-2 leading-snug">
                  {item.description}
                </p>
              </div>

              {/* Tombol Kontak Cepat WhatsApp jika berupa nomor telepon */}
              {item.isPhone && (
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

      {/* Produk Carousel Section */}
      <div className="mt-20 py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-2">
              <ShoppingBag className="h-6 w-6 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Katalog Produk</h2>
            </div>
            <p className="text-sm text-gray-500">
              Varian produk kerupuk tahu unggulan dari UMKM Bagus Hasby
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
            {hasbi.map((item) => (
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

export default Hasbi;