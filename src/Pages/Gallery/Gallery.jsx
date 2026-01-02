import Image from "../../components/UI/image/Image";
import ImagesData from "../../data/ImagesData";

const Gallery = () => {
  return (
    <div className="container">
      <div className="page-wrapper">
        <section
          className="gallery-header"
          style={{ marginBottom: "3rem", textAlign: "center" }}
        >
          <h1>Our Design Gallery</h1>
          <p
            style={{
              color: "var(--muted-color)",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Explore our collection of stunning works. Each piece is crafted with
            attention to detail and a passion for design.
          </p>
        </section>

        <div className="gallery-container">
          {ImagesData.map((photo) => (
            <Image
              urlId={photo.id}
              key={photo.id}
              src={photo.image}
              alt={photo.title}
              imageTitle={photo.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
