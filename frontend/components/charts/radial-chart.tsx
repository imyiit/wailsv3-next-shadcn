import React from "react";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";
export default function RadialChart({
  value,
  color = "text-primary",
  desc,
}: {
  value: number;
  color?: string;
  desc?: string;
}) {
  const cColor =
    value >= 90 ? "text-red-500" : value >= 70 ? "text-yellow-500" : color;
  return (
    <div className="flex flex-col justify-center items-center w-40 select-none">
      <ChartContainer
        config={{}}
        className={`mx-auto aspect-square h-40 ${cColor}`}
      >
        <RadialBarChart
          data={[{ name: "value", value, fill: "currentColor" }]}
          startAngle={90}
          endAngle={-270}
          innerRadius="75%"
          outerRadius="95%"
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar dataKey="value" background />
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-foreground text-xl font-bold"
          >
            {value}%
          </text>
        </RadialBarChart>
      </ChartContainer>
      {desc && (
        <span className="max-w-full truncate" title={desc}>
          {desc}
        </span>
      )}
    </div>
  );
}
