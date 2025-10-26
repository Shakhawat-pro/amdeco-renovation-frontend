import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import Swal from "sweetalert2";
import TittleAnimation from "../../components/TittleAnimation/TittleAnimation";
import useAuth from "../../hooks/useAuth";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import "./QuillCustom.css";

const UserDashboard = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // ✅ replaced before/after with multiple images array
  const [images, setImages] = useState([]);
  const [editorContent, setEditorContent] = useState("");
  const [loading, setLoading] = useState(false);

  const axiosPublic = useAxiosPublic();
  const { user } = useAuth();

  // ✅ handle multiple images (uploaded one by one)
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImages((prev) => [...prev, file]);
    }
  };

  const uploadImage = async (image) => {
    const formData = new FormData();
    formData.append("image", image);
    const imgbbApiKey = "a616b7cb4177b6d22010843ec1f12500";

    const response = await axiosPublic.post(
      `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
      formData
    );

    if (response.data && response.data.data.url) {
      return response.data.data.url;
    } else {
      throw new Error("Image upload failed.");
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);

    if (!editorContent || editorContent === "<p><br></p>") {
      Swal.fire({
        icon: "error",
        title: "Empty Content!",
        text: "Blog content cannot be empty.",
      });
      setLoading(false);
      return;
    }

    try {
      // ✅ Upload all selected images
      const imageUrls = [];
      for (const img of images) {
        const url = await uploadImage(img);
        imageUrls.push(url);
      }

      const blogData = {
        title: data.title,
        category: data.category,
        review: data.review,
        content: editorContent,
        images: imageUrls, // ✅ send images array
        createdAt: new Date().toISOString(),
        name: user.name,
        email: user.email,
        role: user.role,
      };

      const res = await axiosPublic.post("/blog/blog", blogData);

      if (res.status === 200 || res.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Blog Created!",
          text: "Your blog has been posted successfully.",
          timer: 2000,
          showConfirmButton: false,
        });
        reset();
        setImages([]);
        setEditorContent("");
      } else {
        Swal.fire({
          icon: "error",
          title: "Failed!",
          text: "Blog post creation failed.",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: err.message || "Something went wrong!",
      });
    } finally {
      setLoading(false);
    }
  };

  const quillModules = {
    toolbar: [
      [{ font: [] }],
      [{ size: ["small", false, "large", "huge"] }],
      [{ header: [1, 2, 3, 4, 5, 6, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ direction: "rtl" }],
      [{ align: [] }],
      ["blockquote", "code-block"],
      ["link", "clean"],
    ],
  };

  return (
    <div className="min-h-screen flex justify-center items-center px-1 md:px-4 py-12 bg-white">
      <Helmet>
        <title>Client Panel | Créer un article de blog</title>
      </Helmet>

      <div className="w-full max-w-7xl border border-orange-300 rounded-xl bg-white shadow-lg p-4 md:p-8">
        <TittleAnimation
          tittle="Publiez les travaux réalisés"
          subtittle="Créer un article"
        />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block mb-1 text-base md:text-lg font-semibold text-orange-700">
              Titre :
            </label>
            <input
              type="text"
              {...register("title", { required: "Titre est requis" })}
              className="input input-bordered w-full bg-orange-50 border border-orange-200 focus:outline-none focus:ring-2 focus:ring-orange-200"
              placeholder="Enter blog title"
            />
            {errors.title && (
              <p className="text-orange-600 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Editor */}
          <div>
            <label className="block mb-1 font-semibold text-orange-700 text-base md:text-lg">
              Contenu :
            </label>
            <ReactQuill
              theme="snow"
              value={editorContent}
              onChange={setEditorContent}
              modules={quillModules}
              className="bg-white rounded-lg border border-orange-200"
              placeholder="Écrivez votre contenu ici....."
            />
          </div>

          {/* ✅ Multiple Image Upload */}
          <div>
            <label className="block mb-1 text-sm font-semibold text-orange-700">
              Images :
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="file-input file-input-bordered w-full bg-orange-50 border-orange-200"
            />

            {/* Preview all selected images */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {images.map((img, idx) => (
                <div key={idx} className="relative">
                  <img
                    src={URL.createObjectURL(img)}
                    alt={`preview-${idx}`}
                    className="w-full h-40 object-cover rounded-md border border-orange-300"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className={`btn w-full btn-base lg:btn-lg text-white text-lg font-semibold transition ${
              loading
                ? "bg-orange-300 cursor-not-allowed"
                : "bg-orange-600 hover:bg-orange-700"
            }`}
          >
            {loading ? "Publication en cours..." : "Publier"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserDashboard;
