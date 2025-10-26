import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import TittleAnimation from "../../components/TittleAnimation/TittleAnimation";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import "./QuillCustom.css";

const EditMyPostHistory = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  const [editorContent, setEditorContent] = useState("");
  const [images, setImages] = useState([]); // images array like admin panel
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors } } = useForm();

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axiosPublic.get(`/blog/blog/${id}`);
        const blog = res.data;
        setValue("title", blog.title);
        setValue("category", blog.category);
        setValue("review", blog.review);
        setEditorContent(blog.content || "");

        // initialize images array from blog.images (if any)
        const initialImages = Array.isArray(blog.images)
          ? blog.images.map((url, idx) => ({ url, isNew: false, id: `existing-${idx}` }))
          : [];
        setImages(initialImages);
      } catch (err) {
        toast.error("Failed to load blog data.");
      }
    };
    fetchBlog();
  }, [id, setValue, axiosPublic]);

  // Add one image at a time
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    setImages(prev => [...prev, { file, preview, isNew: true }]);
    e.target.value = ""; // reset input to allow re-selecting same file
  };

  const removeImage = (index) => {
    setImages(prev => {
      const removed = prev[index];
      if (removed && removed.preview && removed.isNew) {
        try { URL.revokeObjectURL(removed.preview); } catch(e) {}
      }
      const newArr = [...prev];
      newArr.splice(index, 1);
      return newArr;
    });
  };

  const uploadImage = async (imageFile) => {
    const formData = new FormData();
    formData.append("image", imageFile);
    const imgbbKey = "a616b7cb4177b6d22010843ec1f12500";
    const res = await axiosPublic.post(
      `https://api.imgbb.com/1/upload?key=${imgbbKey}`,
      formData
    );
    return res?.data?.data?.url || "";
  };

  const onSubmit = async (data) => {
    if (!editorContent || editorContent === "<p><br></p>") {
      toast.error("Content is required.");
      return;
    }

    setLoading(true);
    try {
      const finalImageUrls = [];
      for (const img of images) {
        if (img.isNew && img.file) {
          const url = await uploadImage(img.file);
          finalImageUrls.push(url);
        } else if (img.url) {
          finalImageUrls.push(img.url);
        }
      }

      const updatedData = {
        title: data.title,
        category: data.category,
        review: data.review,
        content: editorContent,
        images: finalImageUrls,
      };

      await axiosPublic.put(`/blog/blog/${id}`, updatedData);

      Swal.fire({
        icon: "success",
        title: "Post Updated",
        text: "Your post has been successfully updated!",
        confirmButtonColor: "#d97706",
      }).then(() => {
        navigate(`/user-dashboard/my-post-history-details/${id}`);
      });
    } catch (err) {
      toast.error("Update failed. Try again.");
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
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      [{ align: [] }],
      ["blockquote", "code-block"],
      ["link", "clean"],
    ],
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <TittleAnimation tittle="Modifier mon message" subtittle="Modification de mon message" />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="font-semibold text-orange-700">Titre:</label>
          <input
            type="text"
            {...register("title", { required: "Titre est requis" })}
            className="input input-bordered w-full bg-orange-50"
          />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
        </div>

        <div>
          <label className="font-semibold text-orange-700">Contenu:</label>
          <ReactQuill
            theme="snow"
            value={editorContent}
            onChange={setEditorContent}
            modules={quillModules}
            className="bg-white border border-orange-300 rounded-lg"
          />
        </div>

        <div>
          <label className="text-orange-700 font-medium">Images :</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input w-full mt-2"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
            {images.map((img, idx) => {
              const src = img.isNew ? img.preview : img.url;
              return (
                <div key={img.id || idx} className="relative">
                  <img
                    src={src}
                    alt={`preview-${idx}`}
                    className="w-full h-40 object-cover rounded-md border border-orange-300"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-2 right-2 bg-white/80 rounded-full p-1 shadow"
                    title="Remove image"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          className={`btn btn-base lg:btn-lg w-full text-white font-semibold ${
            loading ? "bg-orange-300 cursor-not-allowed" : "bg-orange-600 hover:bg-orange-700"
          }`}
          disabled={loading}
        >
          {loading ? "Mise à jour..." : "Mettre à jour le message"}
        </button>
      </form>
    </div>
  );
};

export default EditMyPostHistory;