import { format } from "date-fns";
import DOMPurify from "dompurify";
import { useEffect, useRef, useState } from "react";
import { BsArrowsMove } from "react-icons/bs";
import { FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import TittleAnimation from "../../components/TittleAnimation/TittleAnimation";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import { ChevronLeft, ChevronRight } from "lucide-react";

const MyPostHistoryDetails = () => {
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();
  const { id } = useParams();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axiosPublic.get(`/blog/blog/${id}`);
        setBlog(res.data);
      } catch (err) {
        console.error("Failed to load blog", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return format(date, "MMMM d, yyyy, h:mm a"); // Example: June 15, 2025, 7:30 PM
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won’t be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        setActionLoading(true);
        await axiosPublic.delete(`/blog/blog/${id}`);

        await Swal.fire({
          icon: "success",
          title: "Deleted!",
          text: "Your post has been successfully deleted.",
          confirmButtonColor: "#d97706",
        });

        navigate("/user-dashboard/my-post-history");
      } catch (err) {
        console.error("Delete failed", err);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong!",
        });
      } finally {
        setActionLoading(false);
      }
    }
  };

  const handleEdit = () => {
    navigate(`/user-dashboard/my-post-history-details/edit/${id}`);
  };
  const handleOnSiteVisit = () => {
    navigate(`/user-dashboard/my-post-history-details/on/site/visit/${id}`);
  };
  const handleDefectClaim = () => {
    navigate(`/user-dashboard/my-post-history-details/defect/claim/${id}`);
  };

  if (loading) return <LoadingSpinner />;
  if (!blog) return <div className="text-center p-5">No blog found.</div>;

  return (
    <div>
      <div className="max-w-7xl mx-auto p-2 space-y-10">
        <TittleAnimation
          tittle="Détails du blog en attente"
          subtittle="Avis d'administrateur"
        />

        <div className="bg-white border border-orange-100 rounded-xl shadow hover:shadow-md transition">
           {/* ✅ Swipeable Image Gallery */}
       
          <ImageCarousel images={blog.images} />
        

          <div className="p-4 space-y-4">
            <div className="py-2">
              <p className="text-sm text-orange-600 italic">
                📅 Publié le {formatDate(blog.createdAt)}
              </p>
            </div>
            <div className="py-5">
              <h2 className="text-xl font-semibold text-orange-700">
                {blog.title}
              </h2>
            </div>
           
            <div className="pt-5">
              <div
                className="prose text-gray-700 max-w-none"
                dangerouslySetInnerHTML={{
                  __html: DOMPurify.sanitize(blog.content),
                }}
              />
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2  gap-5 w-full py-10">
              {blog.status === "pending" && (
                <button
                  onClick={handleEdit}
                  className="w-full btn btn-base lg:btn-lg bg-blue-500 hover:bg-blue-600 text-white"
                >
                  <FaEdit className="mr-1" /> Éditer
                </button>
              )}
              <button
                onClick={handleDelete}
                className="w-full btn btn-base lg:btn-lg bg-red-500 hover:bg-red-600 text-white"
                disabled={actionLoading}
              >
                <FaTrash className="mr-1" /> Supprimer
              </button>
              {/* {blog.status === "accepted" && (
                <button
                  onClick={handleDefectClaim}
                  className="w-full btn btn-base lg:btn-lg bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <FaEdit className="mr-1" /> Defect Claim
                </button>
              )} */}
              {blog.status === "accepted" && (
                <button
                  onClick={handleOnSiteVisit}
                  className="w-full btn btn-base lg:btn-lg bg-orange-500 hover:bg-orange-600 text-white"
                >
                  <FaEdit className="mr-1" /> Visite sur place
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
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


export default MyPostHistoryDetails;
