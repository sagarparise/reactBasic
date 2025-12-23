import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Swiper Styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Assuming bg is your local image
import bg from '../assets/bg.jpg';

export default function AmazonUi() {
  const [cartCount, setCartCount] = useState(0);

  const products = [
    { id: 1, title: "Tomato", img: "https://media.istockphoto.com/id/171579643/photo/tomato-greenhouse.webp?a=1&b=1&s=612x612&w=0&k=20&c=W6IUz6wWm5UGe6Y-RfqSsF4ICif6We8ZTFGwtmfkHsg=" },
    { id: 2, title: "Chilli", img: "https://images.unsplash.com/photo-1518006959466-0db0b6b4c1d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGNoaWxpfGVufDB8fDB8fHww" },
    { id: 3, title: "Brinjal", img: "https://images.unsplash.com/photo-1613881553903-4543f5f2cac9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YnJpbmphbHxlbnwwfHwwfHx8MA%3D%3D" },
    { id: 4, title: "Cotton", img: "https://images.unsplash.com/photo-1502395809857-fd80069897d0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y290dG9ufGVufDB8fDB8fHww" },
    { id: 5, title: "Organic Seeds", img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&auto=format" },
    { id: 6, title: "Farm Tools", img: "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=600&auto=format" },
  ];

  return (
    <div className="bg-gray-200 min-h-screen font-sans pb-20">
      
      {/* ================= OPTIONAL NAVBAR (For Cart Tracking) ================= */}
      <nav className="bg-gray-900 text-white p-4 sticky top-0 z-50 flex justify-between items-center px-4 md:px-10">
        <h1 className="text-xl font-bold text-yellow-400">amazon.clone</h1>
        <div className="flex items-center gap-2">
           <span className="text-2xl">🛒</span>
           <span className="bg-yellow-400 text-black px-2 rounded-full font-bold">{cartCount}</span>
        </div>
      </nav>

      <main className="max-w-[1500px] mx-auto relative">
        
        {/* ================= HERO CAROUSEL ================= */}
        <div className="relative z-0">
          <Swiper
            modules={[Navigation, Autoplay, Pagination]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000 }}
            loop={true}
            className="h-[300px] md:h-[600px]"
          >
            <SwiperSlide>
              <div className="relative h-full w-full">
                <div className="absolute w-full h-48 bg-gradient-to-t from-gray-200 to-transparent bottom-0 z-20" />
                <img src={bg} alt="Hero 1" className="w-full h-full object-cover" />
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="relative h-full w-full">
                <div className="absolute w-full h-48 bg-gradient-to-t from-gray-200 to-transparent bottom-0 z-20" />
                <img src={'https://media.istockphoto.com/id/518175199/photo/tea-plantation-on-sunset.webp?a=1&b=1&s=612x612&w=0&k=20&c=pmnnzft_LR0MBeOtGFS3GLepHWD_e5Uhvw_HFTIFGM4='} alt="Hero 2" className="w-full h-full object-cover" />
              </div>
            </SwiperSlide>
          </Swiper>
        </div>

        {/* ================= PRODUCT CAROUSEL ================= */}
        <div className="relative z-30 -mt-20 md:-mt-60 px-4 md:px-10">
          <Swiper
            modules={[Navigation]}
            spaceBetween={15}
            slidesPerView={1} // Default for mobile
            navigation={true}
            breakpoints={{
              // sm
              640: { slidesPerView: 2 },
              // lg
              1024: { slidesPerView: 3 },
              // xl
              1280: { slidesPerView: 4 },
            }}
            className="product-swiper"
          >
            {products.map((item) => (
              <SwiperSlide key={item.id} className="h-auto">
                <div className="bg-white p-6 h-full flex flex-col shadow-lg rounded-sm border border-gray-100">
                  <h2 className="text-lg md:text-xl font-bold mb-3 h-14 overflow-hidden text-gray-800">
                    {item.title}
                  </h2>
                  <div className="h-48 md:h-64 mb-4 flex items-center justify-center bg-gray-50 overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <div className="mt-auto">
                    <button
                      onClick={() => setCartCount(prev => prev + 1)}
                      className="w-full bg-yellow-400 border border-yellow-500 py-2 rounded-md text-sm font-semibold active:bg-yellow-600 hover:bg-yellow-500 transition-all shadow-sm"
                    >
                      Add to Cart
                    </button>
                    <p className="mt-3 text-xs text-blue-600 cursor-pointer hover:underline hover:text-orange-700">
                      See more
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </main>

      <style>{`
  /* Container for the buttons */
  .swiper-button-next, .swiper-button-prev {
    background-color: #fff;
    width: 40px;              /* Shorter width */
    height: 40px;             /* Shorter height */
    color: #000;
    padding: 10px;   
     top: 50%;

    transform: translateY(-50%); /* Keeps it perfectly centered */
    box-shadow: 0 2px 5px rgba(0,0,0,0.1);
    transition: all 0.2s ease;
    border: 1px solid #ccc;
  }

  /* Make the actual arrow icon smaller */
  .swiper-button-next:after, .swiper-button-prev:after {
    font-size: 14px;          /* Smaller arrow size */
    font-weight: bold;
  }

  /* Hover effect for better UX */
  .swiper-button-next:hover, .swiper-button-prev:hover {
    background-color: rgba(255, 255, 255, 1);
    width: 35px;              /* Slight expand on hover */
  }

  .swiper-button-next {
   right: 10px; 
   border-radius: 4px 0 0 4px;
   
   
   }
  .swiper-button-prev { left: 0; border-radius: 0 4px 4px 0; }

  /* Hide arrows on very small mobile screens for a cleaner look */
  @media (max-width: 640px) {
    .swiper-button-next, .swiper-button-prev {
      display: none;
    }
  }
`}</style>
    </div>
  );
}