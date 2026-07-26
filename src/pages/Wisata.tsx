import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import { wisata } from '../data/programData';
import { FaChair, FaSwimmingPool, FaToilet, FaUtensils } from 'react-icons/fa';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const facilities = [
  {
    name: 'Toilet & Kamar Bilas',
    description: 'Tempat bilas yang bersih dan nyaman untuk pengunjung setelah berenang.',
    icon: FaToilet,
  },
  {
    name: 'Tempat Duduk & Gazebo',
    description: 'Area istirahat yang teduh dengan tempat duduk yang nyaman untuk keluarga.',
    icon: FaChair,
  },
  {
    name: 'Kolam Anak',
    description: 'Kolam renang yang aman, dangkal, dan menyenangkan untuk anak-anak.',
    icon: FaSwimmingPool,
  },
  {
    name: 'Tempat Makan & Kantin',
    description: 'Area kuliner yang menyediakan berbagai makanan dan minuman lokal.',
    icon: FaUtensils,
  },
];

const Wisata = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="py-16 sm:py-24 bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-semibold tracking-wider uppercase mb-3">
            Destinasi Wisata
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
            Way Belerang Kalianda
          </h1>
          <p className="mt-6 text-base sm:text-lg leading-relaxed text-gray-600">
            Way Belerang adalah destinasi wisata alam yang terletak di Desa Buah Berak, Kalianda, Lampung Selatan.
            Berasal dari mata air panas alami di kaki Gunung Rajabasa yang kaya akan kandungan belerang, tempat ini
            telah dimanfaatkan sejak lama sebagai sarana terapi kesehatan dan pengobatan tradisional.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="mt-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
              Fasilitas Wisata Utama
            </h2>
            <p className="mt-2 text-sm sm:text-base text-gray-600">
              Sarana pendukung untuk kenyamanan liburan Anda di Way Belerang.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((item) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex flex-col rounded-2xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-x-3 mb-3">
                  <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{item.name}</h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Galeri Carousel Section */}
      <div className="mt-20 py-12 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Galeri Foto</h2>
            <p className="text-sm text-gray-500 mt-1">
              Dokumentasi suasana dan area di sekitar wisata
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
            {wisata.map((item) => (
              <SwiperSlide
                key={item.id}
                className="w-[280px] sm:w-[380px] bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
              >
                <div className="h-60 sm:h-72 overflow-hidden">
                  <img
                    src={item.foto}
                    alt={item.nama}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {item.nama}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-2">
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

export default Wisata;