import { format } from "date-fns";
import DOMPurify from "dompurify";
import { useEffect, useRef, useState } from "react";
import { BsArrowsMove } from "react-icons/bs";
import { FaCheck, FaEdit, FaTimes, FaTrash } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import Swal from "sweetalert2";
import LoadingSpinner from "../../../components/LoadingSpinner/LoadingSpinner";
import TittleAnimation from "../../../components/TittleAnimation/TittleAnimation";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import { ChevronLeft, ChevronRight } from "lucide-react";

const PendingPostDetails = () => {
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

  const handleApprove = async () => {
    try {
      setActionLoading(true);
      await axiosPublic.patch(`/blog/blog/accept/${id}`);
      Swal.fire({
        icon: "success",
        title: "Approved!",
        text: "Le blog a été approuvé avec succès.",
        confirmButtonColor: "#3085d6",
      });
      navigate("/admin-dashboard");
    } catch (err) {
      console.error("Approve failed", err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Échec de l'approbation du blog.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async () => {
    try {
      setActionLoading(true);
      await axiosPublic.patch(`/blog/blog/reject/${id}`);
      Swal.fire({
        icon: "success",
        title: "Rejected!",
        text: "Le blog a été rejeté.",
        confirmButtonColor: "#3085d6",
      });
      navigate("/admin-dashboard");
    } catch (err) {
      console.error("Reject failed", err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Échec du rejet du blog.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Vous ne pourrez pas revenir en arrière!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      setActionLoading(true);
      await axiosPublic.delete(`/blog/blog/${id}`);
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "Le blog a été supprimé.",
        confirmButtonColor: "#3085d6",
      });
      navigate("/admin-dashboard");
    } catch (err) {
      console.error("Delete failed", err);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Échec de la suppression du blog.",
        confirmButtonColor: "#d33",
      });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = () => {
    navigate(`/admin-dashboard/post-management/pending-all-post-edit/${id}`);
  };

  if (loading) return <LoadingSpinner />;
  if (!blog) return <div className="text-center p-5">Aucun blog trouvé.</div>;

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-10">
      <TittleAnimation
        tittle="Détails du blog en attente"
        subtittle="Avis d'administrateur sur le blog en attente"
      />

      <div className="bg-white border border-orange-100 rounded-xl shadow hover:shadow-md transition">
        <ImageCarousel images={blog.images} />

        <div className="p-6 space-y-4">
          <div className="py-2">
            <p className="text-sm text-orange-600 italic">
              📅 Publié le {formatDate(blog.createdAt)}
            </p>
          </div>
          <div className="py-5">
            <h1>Informations sur l'auteur du post</h1>
            <p className="text-base font-semibold text-orange-700">
              Nom : {blog.name}
            </p>
            <p className="text-base font-semibold text-orange-700">
              Email : {blog.email}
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 w-full py-10">
            <button
              onClick={handleApprove}
              className="w-full btn btn-base lg:btn-lg bg-green-500 hover:bg-green-600 text-white"
              disabled={actionLoading}
            >
              <FaCheck className="mr-1" /> Approuver
            </button>
            <button
              onClick={handleReject}
              className="w-full btn btn-base lg:btn-lg bg-yellow-500 hover:bg-yellow-600 text-white"
              disabled={actionLoading}
            >
              <FaTimes className="mr-1" /> Rejeter
            </button>
            <button
              onClick={handleEdit}
              className="w-full btn btn-base  lg:btn-lg bg-blue-500 hover:bg-blue-600 text-white"
            >
              <FaEdit className="mr-1" /> Modifier
            </button>
            <button
              onClick={handleDelete}
              className="w-full btn btn-base lg:btn-lg bg-red-500 hover:bg-red-600 text-white"
              disabled={actionLoading}
            >
              <FaTrash className="mr-1" /> Supprimer
            </button>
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
export default PendingPostDetails;
