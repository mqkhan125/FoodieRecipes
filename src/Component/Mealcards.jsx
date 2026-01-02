import React from "react";
import { NavLink } from "react-router-dom";
const Mealcards = ({ details }) => {
  return (
    <div className="meals">
      {!details
        ? "Data not found"
        : details.map((items, index) => {
            return (
              <div className="mealImg" key={index}>
                <img src={items.strMealThumb} />
                <p>{items.strMeal}</p>
                <NavLink to={`/${items.idMeal}`}>
                  <button>Recepe</button>
                </NavLink>
              </div>
            );
          })}
    </div>
  );
};

export default Mealcards;
