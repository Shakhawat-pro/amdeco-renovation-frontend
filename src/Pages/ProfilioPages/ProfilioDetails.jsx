import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import DOMPurify from "dompurify";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import SEO from "../../components/SEO/SEO";
import TittleAnimation from "../../components/TittleAnimation/TittleAnimation";

const fetchApprovedBlog = async (id) => {
  const res = await axios.get(`https://amdeco-renovation.fr/api/blog/blog/${id}`);
  return res.data;
};

const ProfilioDetails = () => {
  const { id } = useParams();

  const {
    data: blog,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["blog", id],
    queryFn: () => fetchApprovedBlog(id),
    enabled: !!id,
  });

  if (isLoading) return <LoadingSpinner />;
  if (isError)
    return <div className="text-center text-red-600 p-5">Error: {error.message}</div>;
  if (!blog) return <div className="text-center p-5">Blog not found.</div>;

  // Extract plain text from HTML content for SEO description
  const plainText = blog.content ? DOMPurify.sanitize(blog.content, { ALLOWED_TAGS: [] }) : "";
  const description = plainText.slice(0, 160) + "...";

  return (
    <>
      <SEO
        title={`${blog.title} | Portfolio AM DECO`}
        description={description}
        keywords={`${blog.title}, rénovation, AM DECO, Île-de-France, portfolio`}
        canonical={`/portfolio-details/${id}`}
        ogImage={blog.images?.[0] || "https://www.amdeco-renovation.fr/og-image.jpg"}
        ogType="article"
      />
      <div className="max-w-7xl mx-auto p-2 space-y-10">
      <TittleAnimation
        tittle="Détails du blog"
        subtittle="Voir l'article complet"
      />

      <div className="bg-white border border-orange-200 rounded-xl shadow-2xl hover:shadow-md transition">
        {/* ✅ Swipeable Image Gallery */}
        {blog.images && blog.images.length > 0 && (
          <ImageCarousel images={blog.images} />
        )}

        <div className="p-4 space-y-4">
          <div className="py-5">
            <h2 className="text-3xl font-semibold text-orange-700">{blog.title}</h2>
          </div>

          {/* Blog Content */}
          <div className="pt-5">
            <div
              className="prose text-gray-700 max-w-none"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(blog.content),
              }}
            />
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

// ✅ Simple swipeable carousel
const ImageCarousel = ({ images }) => {
  const [current, setCurrent] = useState(0);

  const nextImage = () => setCurrent((prev) => (prev + 1) % images.length);
  const prevImage = () =>
    setCurrent((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div className="relative w-full overflow-hidden aspect-video rounded-t-xl shadow-lg h-[250px] md:h-[450px] lg:h-[600px]">
      <img
        src={images[current]}
        alt={`Slide ${current}`}
        className="w-full h-full object-cover transition-all duration-500"
      />

      {/* Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevImage}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition"
          >
            <ChevronLeft className="text-orange-600 w-6 h-6" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-70 rounded-full p-2 hover:bg-opacity-100 transition"
          >
            <ChevronRight className="text-orange-600 w-6 h-6" />
          </button>
        </>
      )}
    </div>
  );
};

export default ProfilioDetails;
