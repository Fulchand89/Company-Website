"use client";

import { imageUrl } from "@/lib/image-url";
import { useEffect, useRef } from "react";

export default function TestimonialSwiper({ testimonials = [] }) {
  const ref = useRef(null);
  const swiperInstanceRef = useRef(null);

  useEffect(() => {
    if (!ref.current || testimonials.length === 0) return;

    let active = true;
    let timer = setTimeout(async () => {
      if (!active || !ref.current) return;
      const [{ default: Swiper }, { Autoplay }] = await Promise.all([
        import("swiper"),
        import("swiper/modules"),
      ]);
      if (!active || !ref.current) return;

      if (swiperInstanceRef.current) {
        swiperInstanceRef.current.destroy(true, true);
      }

      swiperInstanceRef.current = new Swiper(ref.current, {
        modules: [Autoplay],
        slidesPerView: 3,
        spaceBetween: 30,
        loop: testimonials.length > 1,
        centeredSlides: testimonials.length > 2,
        speed: 1000,
        autoplay: { delay: 3000, disableOnInteraction: false },
        observer: true,
        observeParents: true,
        breakpoints: {
          0: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 3 },
        },
      });
    }, 50);

    return () => {
      active = false;
      clearTimeout(timer);
      if (swiperInstanceRef.current) {
        swiperInstanceRef.current.destroy(true, true);
        swiperInstanceRef.current = null;
      }
    };
  }, [testimonials]);

  return (
    <div
      className="swiper !py-5 !px-3 overflow-hidden [&_.swiper-wrapper]:items-stretch [&_.swiper-slide]:!flex [&_.swiper-slide]:justify-center [&_.swiper-slide]:!h-auto"
      ref={ref}
    >
      <div className="swiper-wrapper items-stretch">
        {testimonials.map((item, i) => (
          <div className="swiper-slide flex h-auto self-stretch" key={item.id || i}>
            <div className="w-full max-w-[393px] min-h-[290px] flex flex-col rounded-[16px] border border-slate-300 bg-white p-6 shadow-[0_6px_18px_-2px_rgba(15,23,42,0.14),0_2px_6px_-1px_rgba(15,23,42,0.08)]">
              {/* Header: avatar + stars inside bordered card */}
              <div className="flex items-center justify-between gap-4 mb-5">
                <div className="w-[64px] h-[64px] rounded-full overflow-hidden shrink-0 border border-black/15 bg-slate-100">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={imageUrl(item.img || "/assets/images/hero/client-img1.png")}
                    alt={item.name || "Client"}
                    className="w-full h-full object-cover object-center block"
                  />
                </div>
                <div className="text-[22px] leading-none tracking-[1px] text-[#ffb800]">
                  {"★".repeat(item.rating || 5)}
                </div>
              </div>
              <p className="text-[15px] leading-[24px] text-[#757575] line-clamp-4 mb-6">
                {item.text || "No review text provided."}
              </p>
              <div className="mt-auto pt-2">
                <h5 className="mb-1 text-[20px] font-bold leading-6 text-[#bd1232]">{item.name}</h5>
                <p className="mb-0 text-[14px] leading-5">
                  <span className="text-[#757575]">Project : </span>
                  <span className="font-semibold text-[#f05263]">{item.project}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
