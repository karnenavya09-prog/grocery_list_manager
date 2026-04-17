import Plot from "react-plotly.js";
function Chart({ items }) {
  const categoryCount = {};

  items.forEach((item) => {
    categoryCount[item.category] =
      (categoryCount[item.category] || 0) + 1;
  });

  return (
    <Plot
      data={[
        {
          type: "pie",
          labels: Object.keys(categoryCount),
          values: Object.values(categoryCount),
        },
      ]}
      layout={{ title: "Items by Category" }}
    />
  );
}

export default Chart;