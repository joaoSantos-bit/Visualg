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
        value={barValue}
        showLabel={true}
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
      aria-label="Sorting bars visualization"
    >
      {renderedBars}
    </section>
  );
};

export default BarsContainer;
