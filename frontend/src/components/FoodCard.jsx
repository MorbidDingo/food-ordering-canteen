export default function FoodCard({ food_item }) {
    return (
      <div className="card" style={{ width: "18rem" }}>
        <img
          src={food_item.img}
          className="card-img-top"
          alt={food_item.title}
        />
        <div className="card-body">
          <h5 className="card-title">{food_item.title}</h5>
          <p className="card-text">{food_item.description}</p>
          <button className="btn btn-primary">Go somewhere</button>
        </div>
      </div>
    )
  }
  