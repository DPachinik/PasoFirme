import { Swiper, SwiperSlide } from 'swiper/react';
import type { Product } from '../../../features/products/types/product';
import 'swiper/css';
import 'swiper/css/pagination';
import { Navigation, Pagination } from 'swiper/modules';

interface ImageContainerProps {
  product: Product;
}

export function ImageContainer({ product }: ImageContainerProps) {
  return (
    <Swiper
        modules={[Navigation, Pagination]}
        slidesPerView={1}
        spaceBetween={5}
        loop={product.imagenes.length > 1}
        grabCursor={product.imagenes.length > 1}
        allowTouchMove={product.imagenes.length > 1}
        pagination={{clickable: true,}}
        navigation
        style={{
            '--swiper-pagination-color': '#000000',
            '--swiper-pagination-bullet-inactive-color': '#000000',
            '--swiper-pagination-bullet-inactive-opacity': '0.5',
        } as React.CSSProperties}
        className="product-swiper"
    >
      {product.imagenes.map((image,i) => (
        <SwiperSlide
          key={i}
          className=" w-full rounded-2xl bg-secondary pb-4"
        >
          <img
            src={image.url}
            alt={image.uidImage}
            loading="lazy"
            draggable={false}
            className="h-[250px] w-full object-contain pb-2 rounded-2xl "
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
