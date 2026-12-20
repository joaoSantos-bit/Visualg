import React from "react";
import Bar from "./Bar";

const BarsContainer = ({
  heightContainer,
  barsValues,
  sortedStatusBars,
  comparedBars,
  maxValue,
  colors
}) => {
  const containerStyle = {
    padding: "50px 30px 10px 30px",
    display: "flex",
    alignItems: "flex-end",
    boxSizing: "border-box",
    justifyContent: "space-evenly",
    height: heightContainer
  };

  const renderedBars = barsValues.map((barValue, index) => {
    let barColor = colors.base;
    if (comparedBars.includes(index)) barColor = colors.swapping;
    if (sortedStatusBars[index]) barColor = colors.sorted;

    return (
      <Bar
        id={index}
        key={index}
        height={`calc((100% / ${maxValue}) * ${barValue})`}
        width={`calc(90% / ${barsValues.length})`}
        color={barColor}
      />
    );
  });

  return (
    <section
      className="Container"
      style={containerStyle}
      aria-label="Visualização das barras"
    >
      {renderedBars}
    </section>
  );
};

export default BarsContainer;
