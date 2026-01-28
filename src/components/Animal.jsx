import animalArr from "../utils/constants.js";

function Animal({ selectedAnimal }) {
  let animal = animalArr.find((item) => {
    return item.name == selectedAnimal;
  });
  animal = animal?.image
    ? animal
    : animalArr.find((item) => {
        return item.name == "default";
      });
  return <img src={animal.image} alt={animal.name} />;
}
export default Animal;
