import { useParams, Link } from "react-router-dom";
import ImagesData from "../../data/ImagesData.jsx";
import "./ImageDetail.css";

const ImageDetail = () => {
  const { urlId } = useParams();
  const selectedImage = ImagesData.find((img) => img.id === parseInt(urlId));

  if (!selectedImage) {
    return (
      <div
        className="container"
        style={{ textAlign: "center", marginTop: "4rem" }}
      >
        <h2>Image not found</h2>
        <Link
          to="/gallery"
          className="btn-primary"
          style={{ marginTop: "1rem" }}
        >
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="image-detail-page">
      <div className="container">
        <Link to="/gallery" className="back-link">
          &larr; Back to Gallery
        </Link>
        <div className="detail-content">
          <div className="detail-image-wrapper">
            <img src={selectedImage.image} alt={selectedImage.title} />
          </div>
          <div className="detail-info">
            <h1 className="detail-title">{selectedImage.title}</h1>
            <p className="detail-description">
              This is a placeholder description for the artwork. In a real
              application, this would contain details about the medium, size,
              and inspiration behind the piece.
            </p>
            <div className="detail-meta">
              <span>
                Category: <strong>Art</strong>
              </span>
              <span>
                Date: <strong>2023</strong>
              </span>
            </div>
            <button
              className="btn-primary"
              onClick={() => alert("Download feature coming soon!")}
            >
              Download Image
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageDetail;
