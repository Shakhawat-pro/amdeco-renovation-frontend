import DOMPurify from "dompurify";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../../components/LoadingSpinner/LoadingSpinner";
import SEO from "../../components/SEO/SEO";
import TittleAnimation from "../../components/TittleAnimation/TittleAnimation";
import useAxiosPublic from "../../hooks/useAxiosPublic";
import Quote from "../UserQuotePages/Quote";

const Profilio = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const axiosPublic = useAxiosPublic();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAcceptedBlogs = async () => {
      try {
        setLoading(true);
        const res = await axiosPublic.get("/blog/blog?status=accepted");
        const data = res.data || [];
        setBlogs(data);
      } catch (err) {
        console.error("Failed to load blogs", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAcceptedBlogs();
  }, [axiosPublic]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <SEO
        title="Portfolio - Nos Réalisations | AM DECO Rénovation Île-de-France"
        description="Découvrez nos réalisations de rénovation en Île-de-France : peinture, carrelage, plâtrerie, salles de bain, cuisines. Des chantiers qui parlent d'eux-mêmes."
        keywords="portfolio rénovation, réalisations AM DECO, travaux peinture, travaux carrelage, rénovation salle de bain, rénovation cuisine, avant après rénovation"
        canonical="/portfolio"
      />
      <div className="p-4">
        <TittleAnimation
          tittle="Nos réalisations"
          subtittle={`Des chantiers qui parlent d'eux-mêmes (${blogs.length})`}
        />

        {blogs.length === 0 ? (
          <p className="text-gray-500 p-5">Aucun blog approuvé trouvé.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {blogs.map((blog) => (
              <div
                key={blog._id}
                className="card w-full bg-white border border-orange-100 rounded-md shadow-md hover:shadow-lg transition duration-300"
              >
                {/* Image */}
                <figure className="rounded-t-2xl overflow-hidden p-2">
                  <img
                    src={blog.images?.[0] || "https://via.placeholder.com/300x200"}
                    alt="Blog"
                    className="w-full h-48 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </figure>

                <div className="card-body p-4 space-y-3 bg-orange-50">
                  <p className="text-base text-gray-600">
                    Titre:{" "}
                    <span className="text-orange-600 font-medium">
                      {blog.title?.slice(0, 40)} ...
                    </span>
                  </p>
                  
                  <p className="text-base text-gray-600">
                    Contenu:{" "}
                    <div
                      className="line-clamp-3 prose max-w-none font-medium"
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(blog.content?.slice(0, 100)),
                      }}
                    ></div>
                  </p>

                  {/* Button */}
                  <div className="card-actions pt-2">
                    <button
                      onClick={() => navigate(`/portfolio-details/${blog._id}`)}
                      className="btn w-[95%] btn-base lg:btn-lg bg-orange-500 hover:bg-orange-600 text-white rounded-md px-4 py-2 mx-auto"
                    >
                      Voir les détails
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <Quote />
    </>
  );
};

export default Profilio;
