import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import TittleAnimation from "../../../components/TittleAnimation/TittleAnimation";
import useAxiosPublic from "../../../hooks/useAxiosPublic";
import "./QuillCustom.css";

const PendingPostEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const axiosPublic = useAxiosPublic();

  const [editorContent, setEditorContent] = useState("");
  // images array holds objects: { id?, file?, preview?, url?, isNew: boolean }
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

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

  // Add one image (one-by-one)
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // create preview URL
    const preview = URL.createObjectURL(file);
    setImages((prev) => [...prev, { file, preview, isNew: true }]);
    // reset the input value so same file can be re-selected if needed
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => {
      const removed = prev[index];
      // revoke preview objectURL if present to avoid memory leak
      if (removed && removed.preview && removed.isNew) {
        try {
          URL.revokeObjectURL(removed.preview);
        } catch (e) { /* ignore */ }
      }
      const newArr = [...prev];
      newArr.splice(index, 1);
      return newArr;
    });
  };

  // uploads single file to imgbb (returns url)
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
      // for each image, if isNew upload and get url; else keep existing url
      const finalImageUrls = [];
      for (const img of images) {
        if (img.isNew && img.file) {
          const url = await uploadImage(img.file);
          finalImageUrls.push(url);
        } else if (img.url) {
          finalImageUrls.push(img.url);
        }
        // else skip any malformed entry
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
        text: "Le message a été mis à jour avec succès !",
        confirmButtonColor: "#d97706",
      }).then(() => {
        navigate(`/admin-dashboard/post-management/pending-all-post-details/${id}`);
      });
    } catch (err) {
      console.error(err);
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
      <TittleAnimation
        tittle="Modifier le message en attente"
        subtittle="Modification par l'administrateur"
      />
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="font-semibold text-orange-700">Titre:</label>
          <input
            type="text"
            {...register("title", { required: "Titre est requis" })}
            className="input input-bordered w-full bg-orange-50"
            placeholder="Entrez le titre"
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
            placeholder="Écrivez votre contenu ici....."
          />
        </div>

        {/* Multiple images one-by-one (preview + remove) */}
        <div>
          <label className="text-orange-700 font-medium">Images :</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="file-input w-full mt-2"
          />

          {/* previews */}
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
          {loading ? "Mise à jour..." : "Mettre à jour le post"}
        </button>
      </form>
    </div>
  );
};

export default PendingPostEdit;
