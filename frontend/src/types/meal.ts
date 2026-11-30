export type MealIngredient = [name: string, grams: number];

export type PlannedMeal = {
  name: string;
  time: string;
  title: string;
  meta: string;
  price: string;
  kcal: number;
  macros: {
    protein: number;
    fat: number;
    carbs: number;
  };
  ingredients: MealIngredient[];
};
