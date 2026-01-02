import { Link } from "react-router-dom";
import "./Image.css";

const Image = (props) => {
  const { src, alt, urlId, imageTitle } = props;
  return (
    <>
      <div className="image-card">
        <figure>
          <img src={src} alt={alt} loading="lazy" />
        </figure>
        <div className="image-card-content">
          <h3 className="image-card-title">{imageTitle}</h3>
          <Link
            to={`/gallery/${urlId}`}
            className="btn-primary"
            style={{ alignSelf: "start", marginTop: "1rem" }}
          >
            View Details
          </Link>
        </div>
      </div>
    </>
  );
};

export default Image;
