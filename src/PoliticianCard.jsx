import { memo } from "react";

const PoliticianCard = memo(({ name, biography, image, position }) => {
  return (
    <>
      <div className="col-4 my-3">
        <div className="card h-100 g-2 ">
          <img className="card-img" src={image} alt={name} />

          <div className="card-body bg-light ">
            <div className="card-title mb-3">
              <h1 className="fs-2 fw-bold text-info">{name}</h1>
            </div>
            <div className="card-subtitle mb-3 text-info">{position}</div>
            <div className="card-text mb-3 text-info">{biography}</div>
          </div>
        </div>
      </div>
    </>
  );
});
export default PoliticianCard;
