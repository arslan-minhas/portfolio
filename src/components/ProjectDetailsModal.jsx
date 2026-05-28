import React, { useCallback, useEffect, useState } from "react";
import { Modal } from "react-bootstrap";
import useEmblaCarousel from "embla-carousel-react";

function ImageCarousel({ images }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollTo = useCallback(
    (index) => emblaApi && emblaApi.scrollTo(index),
    [emblaApi]
  );

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  return (
    <div className="slider-image">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {images.map((src, i) => (
            <div className="embla__slide" key={i}>
              <img src={src} alt="" className="embla__slide__img" />
            </div>
          ))}
        </div>
      </div>
      {images.length > 1 ? (
        <div className="embla__dots">
          {images.map((_, i) => (
            <button
              key={i}
              type="button"
              className={
                "embla__dot" + (i === selectedIndex ? " embla__dot--selected" : "")
              }
              onClick={() => scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ProjectDetailsModal(props) {
  const { data } = props;
  const technologies = data && data.technologies;
  const images = data && data.images;
  const title = data && data.title;
  const description = data && data.description;
  const url = data && data.url;

  const tech =
    technologies &&
    technologies.map((icons, i) => (
      <li className="list-inline-item mx-3" key={i}>
        <span>
          <div className="text-center">
            <i className={icons.class} style={{ fontSize: "300%" }}>
              <p className="text-center" style={{ fontSize: "30%" }}>
                {icons.name}
              </p>
            </i>
          </div>
        </span>
      </li>
    ));

  return (
    <Modal
      {...props}
      size="lg"
      aria-labelledby="contained-modal-title-vcenter"
      centered
      className="modal-inside"
    >
      <span onClick={props.onHide} className="modal-close">
        <i className="fas fa-times fa-3x close-icon"></i>
      </span>
      <div className="col-md-12">
        <div className="col-md-10 mx-auto" style={{ paddingBottom: "50px" }}>
          <div className="slider-tab">
            <span
              className="iconify slider-iconfiy"
              data-icon="emojione:red-circle"
              data-inline="false"
              style={{ marginLeft: "5px" }}
            ></span>{" "}
            &nbsp;{" "}
            <span
              className="iconify slider-iconfiy"
              data-icon="twemoji:yellow-circle"
              data-inline="false"
            ></span>{" "}
            &nbsp;{" "}
            <span
              className="iconify slider-iconfiy"
              data-icon="twemoji:green-circle"
              data-inline="false"
            ></span>
          </div>
          {images ? <ImageCarousel images={images} /> : null}
        </div>
        <div className="col-md-10 mx-auto">
          <h3 style={{ padding: "5px 5px 0 5px" }}>
            {title}
            {url ? (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="link-href"
              >
                <i
                  className="fas fa-external-link-alt"
                  style={{ marginLeft: "10px" }}
                ></i>
              </a>
            ) : null}
          </h3>
          <p className="modal-description">{description}</p>
          <div className="col-md-12 text-center">
            <ul className="list-inline mx-auto">{tech}</ul>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default ProjectDetailsModal;

# touched on 2026-07-14T16:59:51+00:00

# touched on 2026-07-14T16:59:51+00:00

# touched on 2026-07-14T16:59:52+00:00

# touched on 2026-07-14T17:00:01+00:00

# touched on 2026-07-14T17:00:01+00:00

# touched on 2026-07-14T17:00:02+00:00

# touched on 2026-07-14T17:00:08+00:00

# touched on 2026-07-14T17:00:08+00:00

# touched on 2026-07-14T17:00:11+00:00

# touched on 2026-07-14T17:00:12+00:00

# touched on 2026-07-14T17:00:16+00:00

# touched on 2026-07-14T17:00:18+00:00

# touched on 2026-07-14T17:00:21+00:00

# touched on 2026-07-14T17:00:22+00:00

# touched on 2026-07-14T17:00:25+00:00

# touched on 2026-07-14T17:00:28+00:00

# touched on 2026-07-14T17:00:28+00:00

# touched on 2026-07-14T17:00:37+00:00

# touched on 2026-07-14T17:00:42+00:00
