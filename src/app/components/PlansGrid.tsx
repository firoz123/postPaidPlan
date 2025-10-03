// components/PlansGrid.tsx
'use client';
import PlanCard from "./PlanCard";
import { Swiper, SwiperSlide } from 'swiper/react';
// import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
// import 'swiper/css/navigation';
// import 'swiper/css/pagination';

const plans = [
  {
    title: "Power Plan 125",
    price: 125,
    duration: "For 12 months",
    data:{ current: "4 GB", old: "", label: "National Data"},
    minutes: { value: "100", label: "Flexi minutes" },
    benefits: [
      "No activation fee. Save AED 125",
      "4 GB free data on WiFi UAE"
    ],
  },
  {
    title: "Power Plan 200",
    price: 200,
    duration: "For 12 months",
    data:{ current: "26 GB", old: "13 GB", label: "Double National Data"},
    minutes: { value: "400", label: "Flexi minutes" },
    benefits: [
      "400 Flexi minutes",
      "26GB National Data",
      "15GB WiFi UAE",
      "Save AED 125 Activation"
    ],
    limitedOffer: "Limited time offer",
    extraOffer: "The Entertainer on us for 12 months",
    popular: true,
  },
  {
    title: "Power Plan 300",
    price: 300,
    duration: "For 12 months",
    data:{ current: "100 GB", old: "50 GB", label: "Double National Data"},
    minutes: { value: "1020", label: "Flexi minutes" },
    benefits: [
      "1020 Flexi minutes",
      "50GB National Data",
      "25GB WiFi UAE",
      "Amazon Prime Included"
    ],
    limitedOffer: "Limited time offer",
    extraOffer: "The Entertainer on us for 12 months",
  },
  {
    title: "Power Plan 500",
    price: 500,
    duration: "For 12 months",
    data:{ current: "500 GB", old: "300 GB", label: "Double National Data"},
    minutes: { value: "2024", label: "Flexi minutes" },
    benefits: [
      "1020 Flexi minutes",
      "50GB National Data",
      "25GB WiFi UAE",
      "Amazon Prime Included"
    ],
    limitedOffer: "Limited time offer",
    extraOffer: "The Entertainer on us for 12 months",
  },
  {
    title: "Power Plan 500",
    price: 500,
    duration: "For 12 months",
    data:{ current: "500 GB", old: "250 GB", label: "Double National Data"},
    minutes: { value: "2024", label: "Flexi minutes" },
    benefits: [
      "1020 Flexi minutes",
      "50GB National Data",
      "25GB WiFi UAE",
      "Amazon Prime Included"
    ],
    limitedOffer: "Limited time offer",
    extraOffer: "The Entertainer on us for 12 months",
  },
  {
    title: "Power Plan 700",
    price: 700,
    duration: "For 12 months",
    data:{ current: "750 GB", old: "350 GB", label: "Double National Data"},
    minutes: { value: "3036", label: "Flexi minutes" },
    benefits: [
      "3036 Flexi minutes",
      "700GB National Data",
      "250GB WiFi UAE",
      "Amazon Prime Included"
    ],
    limitedOffer: "Limited time offer",
    extraOffer: "The Entertainer on us for 12 months",
  },
];

export default function PlansGrid() {
  return (
    <>   
    <section className="py-12 px-24 bg-gray-100">
      {/* <h2 className="text-2xl font-bold text-center mb-8">
        Choose Your Power Plan
      </h2> */}
      <Swiper
        spaceBetween={5}
        slidesPerView={4}
        autoplay={true}
        loop={true}    
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          768: { slidesPerView: 2, spaceBetween: 10 },
          1024: { slidesPerView: 3, spaceBetween: 10 },
          1300: { slidesPerView: 4, spaceBetween: 5 },
          1500: { slidesPerView: 5, spaceBetween: 5 },
        }}
      className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {plans.map((plan, i) => (
          // <PlanCard key={i} {...plan} />
          <SwiperSlide key={i}>
            <PlanCard {...plan} />
          </SwiperSlide>
        ))}     
      </Swiper>
    </section>
    </>
  );
}
