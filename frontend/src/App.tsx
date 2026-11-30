import { useMemo, useState } from "react";
import type { SubmitEvent } from "react";
import meals from "./context/data/meals";
import AppFooter from "./components/AppFooter/AppFooter";
import AppIntro from "./components/AppIntro/AppIntro";
import Header from "./components/Header/Header";
import MealPlanSection from "./components/MealPlanSection/MealPlanSection";
import ProfileSection from "./components/ProfileSection/ProfileSection";
import ResultsSection from "./components/ResultsSection/ResultsSection";
import type { PlannedMeal } from "./types/meal";

type Goal = "maintain" | "reduce" | "gain";

const App = () => {
  const [budget, setBudget] = useState("35");
  const [mass, setMass] = useState("72");
  const [height, setHeight] = useState("178");
  const [age, setAge] = useState("");
  const [activity, setActivity] = useState("high");
  const [goal, setGoal] = useState<Goal>("maintain");
  const [hasCalculated, setHasCalculated] = useState(false);

  const bmi = useMemo(() => {
    const weight = Number(mass);
    const heightInMeters = Number(height) / 100;
    if (!weight || !heightInMeters) return null;
    return weight / (heightInMeters * heightInMeters);
  }, [height, mass]);

  const calories = goal === "reduce" ? 2850 : goal === "gain" ? 3600 : 3250;
  const dailyCost = 21.4;
  const isBudgetExceeded = Number(budget) > 0 && dailyCost > Number(budget);
  const macroTargets = {
    protein: Math.round((calories * 0.3) / 4),
    fat: Math.round((calories * 0.25) / 9),
    carbs: Math.round((calories * 0.45) / 4),
  };
  const mealPlan: PlannedMeal[] = meals.map((meal) => ({
    ...meal,
    kcal: Math.round(calories * meal.calorieShare),
    macros: {
      protein: Math.round(macroTargets.protein * meal.calorieShare),
      fat: Math.round(macroTargets.fat * meal.calorieShare),
      carbs: Math.round(macroTargets.carbs * meal.calorieShare),
    },
    ingredients: meal.ingredients.map(([name, grams]) => [
      name,
      Math.max(
        5,
        Math.round(
          (grams * (Math.round(calories * meal.calorieShare) / meal.baseKcal)) /
            5,
        ) * 5,
      ),
    ]),
  }));
  const plannedCalories = mealPlan.reduce(
    (total, meal) => total + meal.kcal,
    0,
  );

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setHasCalculated(true);
  };

  const bmiLabel =
    bmi === null
      ? "Uzupełnij dane"
      : bmi < 18.5
        ? "Niedowaga"
        : bmi < 25
          ? "Prawidłowa masa"
          : bmi < 30
            ? "Nadwaga"
            : "Otyłość";

  return (
    <main className="mx-auto min-h-screen max-w-[1260px] bg-[#fcfbf8] px-5 text-[#242328] shadow-[0_0_60px_rgba(37,34,41,0.04)] sm:px-14">
      <Header />
      <div className="mx-auto max-w-[1120px]">
        <AppIntro />
        <ProfileSection
          budget={budget}
          mass={mass}
          height={height}
          age={age}
          activity={activity}
          goal={goal}
          onBudgetChange={setBudget}
          onMassChange={setMass}
          onHeightChange={setHeight}
          onAgeChange={setAge}
          onActivityChange={setActivity}
          onGoalChange={setGoal}
          onSubmit={handleSubmit}
        />
        <ResultsSection
          bmi={bmi}
          bmiLabel={bmiLabel}
          calories={calories}
          macroTargets={macroTargets}
        />
        {hasCalculated && (
          <MealPlanSection
            plannedMeals={mealPlan}
            plannedCalories={plannedCalories}
            calories={calories}
            dailyCost={dailyCost}
            budget={budget}
            isBudgetExceeded={isBudgetExceeded}
          />
        )}
      </div>
      <AppFooter />
    </main>
  );
};

export default App;
