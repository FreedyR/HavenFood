import type { PlannedMeal } from "../../types/meal";
import MealItem from "../MealItem/MealItem";
import VitaminSection from "../VitaminSection/VitaminSection";

type MealPlanSectionProps = {
  plannedMeals: PlannedMeal[];
  plannedCalories: number;
  calories: number;
  dailyCost: number;
  budget: string;
  isBudgetExceeded: boolean;
};

const MealPlanSection = ({
  plannedMeals,
  plannedCalories,
  calories,
  dailyCost,
  budget,
  isBudgetExceeded,
}: MealPlanSectionProps) => {
  return (
    <section className="my-[50px] sm:mt-[76px] sm:mb-[30px]">
      <div className="mb-[22px] flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[1.8px] text-[#cf697b]">Plan na dziś</p>
          <h2 className="mb-1 text-[25px] font-medium tracking-[-0.8px] sm:text-[29px]">Przykładowy jadłospis</h2>
        </div>
        <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:gap-5">
          <div className="text-left text-[10px] text-[#9b9895] sm:text-right">
            <span>Plan / zapotrzebowanie</span>
            <strong className="ml-2 text-[17px] font-medium text-[#5b8859]">{plannedCalories.toLocaleString("pl-PL")} kcal</strong>
            <small>/ {calories.toLocaleString("pl-PL")} kcal</small>
          </div>
          <div className="text-left text-[11px] text-[#9b9895] sm:text-right">
            <span>Budżet</span>
            <strong className="ml-2 text-xl font-medium text-[#242328]">{dailyCost.toFixed(2).replace(".", ",")} zł</strong>
            <small>/ {budget || "0"} zł</small>
          </div>
        </div>
      </div>
      {isBudgetExceeded && (
        <div className="mb-3 bg-[#fff6e2] px-3.5 py-2.5 text-[11px] text-[#8d681c]" role="status">
          Ten przykładowy plan przekracza budżet. Możesz wygenerować tańszą
          alternatywę.
        </div>
      )}
      <div className="border-t border-[#dfddd8]">
        {plannedMeals.map((meal, index) => (
          <MealItem key={meal.name} meal={meal} index={index} />
        ))}
      </div>
      <VitaminSection />
      <p className="mt-5 text-[10px] leading-[1.5] text-[#9b9895]">
        Plan ma charakter edukacyjny. Koszt jest orientacyjny i zależy od cen
        oraz regionu. W razie chorób, ciąży lub zaburzeń odżywiania skonsultuj
        się ze specjalistą.
      </p>
    </section>
  );
};

export default MealPlanSection;
