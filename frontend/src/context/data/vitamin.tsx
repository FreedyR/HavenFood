interface VitaminSummaryItem {
  name: string;
  status: string;
  statusClass: string;
  quantity: string;
  reference: string;
  missing: string;
  amount: string;
  sources: string;
}

const vitaminSummary: VitaminSummaryItem[] = [
  {
    name: "Witamina B12",
    status: "Obecna",
    statusClass: "covered",
    quantity: "2,4 µg",
    reference: "2,5 µg",
    missing: "0,1 µg",
    amount: "Dzięki jogurtowi, twarogowi i kurczakowi",
    sources: "Jaja · ryby · nabiał · produkty fortyfikowane",
  },
  {
    name: "Witamina C",
    status: "Obecna częściowo",
    statusClass: "partial",
    quantity: "61 mg",
    reference: "80 mg",
    missing: "19 mg",
    amount: "Warzywa w obiedzie i pomidor dostarczają jej część",
    sources: "Papryka · kiwi · cytrusy · natka pietruszki",
  },
  {
    name: "Witamina D",
    status: "Możliwa luka",
    statusClass: "gap",
    quantity: "2,1 µg",
    reference: "5 µg",
    missing: "2,9 µg",
    amount: "Jadłospis nie zawiera istotnego źródła witaminy D",
    sources: "Tłuste ryby · jaja · produkty fortyfikowane",
  },
  {
    name: "Witamina A",
    status: "Do uzupełnienia",
    statusClass: "partial",
    quantity: "650 µg RAE",
    reference: "800 µg RAE",
    missing: "150 µg RAE",
    amount: "Warto dodać więcej warzyw pomarańczowych lub zielonych",
    sources: "Marchew · dynia · szpinak · jarmuż",
  },
];

export default vitaminSummary;
