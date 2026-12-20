import React, { CSSProperties } from "react";
import Bar from "./Bar";

interface BarsColors {
  base: string;
  swapping: string;
  sorted: string;
}

interface BarsContainerProps {
  heightContainer: string;
  barsValues: number[];
  sortedStatusBars: boolean[];
  comparedBars: number[];
  maxValue: number;
  colors: BarsColors;
}

const BarsContainer = ({
  heightContainer,
  barsValues,
  sortedStatusBars,
  comparedBars,
  maxValue,
  colors
}: BarsContainerProps) => {
  const containerStyle: CSSProperties = {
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
