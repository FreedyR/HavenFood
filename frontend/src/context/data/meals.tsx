interface Meal {
  name: string;
  time: string;
  title: string;
  meta: string;
  calorieShare: number;
  baseKcal: number;
  price: string;
  ingredients: [string, number][];
}

const meals: Meal[] = [
  {
    name: "Śniadanie",
    time: "08:00",
    title: "Owsianka z bananem i masłem orzechowym",
    meta: "Płatki owsiane · banan · jogurt naturalny",
    calorieShare: 0.3,
    baseKcal: 520,
    price: "4,80 zł",
    ingredients: [
      ["Płatki owsiane", 70],
      ["Banan", 120],
      ["Jogurt naturalny", 150],
      ["Masło orzechowe", 15],
    ] as [string, number][],
  },
  {
    name: "Obiad",
    time: "13:00",
    title: "Bowl z kurczakiem, ryżem i warzywami",
    meta: "Pierś z kurczaka · ryż · marchew · brokuł",
    calorieShare: 0.42,
    baseKcal: 690,
    price: "10,20 zł",
    ingredients: [
      ["Pierś z kurczaka", 150],
      ["Ryż, masa sucha", 90],
      ["Brokuł i marchew", 250],
      ["Oliwa", 10],
    ] as [string, number][],
  },
  {
    name: "Kolacja",
    time: "19:00",
    title: "Kanapki z twarożkiem i warzywami",
    meta: "Chleb pełnoziarnisty · twaróg · pomidor",
    calorieShare: 0.28,
    baseKcal: 440,
    price: "6,40 zł",
    ingredients: [
      ["Chleb pełnoziarnisty", 140],
      ["Twaróg półtłusty", 120],
      ["Pomidor", 120],
      ["Ogórek", 100],
    ] as [string, number][],
  },
];

export default meals;
