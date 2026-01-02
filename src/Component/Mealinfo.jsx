import { useState } from "react";
import { useParams } from "react-router-dom";

const Mealinfo = () => {
  const { mealid } = useParams();
  const [infoData, setInfoData] = useState();

  const getInfo = async () => {
    const get = await fetch(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
    );
    const jsonData = await get.json();
    setInfoData(jsonData.meals[0]);
  };

  if (infoData != "") {
    getInfo();
  }

  return (
    <>
      {!infoData ? (
        "Data not found"
      ) : (
        <div className="mealInfo">
          <img src={infoData.strMealThumb} />
          <div className="info">
            <h1> Recipe Details</h1>
            <button>{infoData.strMeal}</button>
            <h4>{infoData.strInstructions}</h4>
          </div>
        </div>
      )}
    </>
  );
};

export default Mealinfo;
