import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { cn } from "@/lib/utils";

/** Recharts needs plain colours. These match the Tailwind theme */
export const barColors = {
  brand: "#1D63EB",
  brandDeep: "#123FA8",
  gold: "#D99A2B",
  ink: "#0E1A35",
  muted: "#B6BBC6",
};

export type Segment = { name: string; value: number; color: string };

/** One horizontal Recharts bar: a share of a total, or a total split into parts */
export function SegmentBar({
  segments,
  total = segments.reduce((sum, { value }) => sum + value, 0),
  surface = "#FFFFFF",
  showTooltip = true,
  className,
}: {
  segments: Segment[];
  total?: number;
  /** Colour behind the bar, used for the gaps between parts */
  surface?: string;
  showTooltip?: boolean;
  /** Size and the colour of the empty part */
  className?: string;
}) {
  const visible = segments.filter(({ value }) => value > 0);
  const sum = visible.reduce((acc, { value }) => acc + value, 0);
  const getShare = (value: number) => `${Number(((value / total) * 100).toFixed(1))}%`;

  return (
    <div
      role="img"
      aria-label={
        visible.map(({ name, value }) => `${name}: ${getShare(value)}`).join(", ") || "None"
      }
      className={cn("h-2 w-full rounded-full bg-ice", className)}
    >
      {visible.length > 0 && (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={[Object.fromEntries(visible.map(({ name, value }) => [name, value]))]}
            margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            barCategoryGap={0}
          >
            <XAxis type="number" hide domain={[0, total]} />
            <YAxis type="category" hide />
            {showTooltip && (
              <Tooltip
                shared={false}
                cursor={false}
                position={{ y: -32 }}
                allowEscapeViewBox={{ y: true }}
                wrapperStyle={{ zIndex: 10 }}
                content={({ active, payload }) => {
                  const part = visible.find(({ name }) => name === payload?.[0]?.name);
                  if (!active || !part) return null;
                  return (
                    <p className="whitespace-nowrap rounded-[8px] bg-ink px-2 py-1 text-[12px] text-white">
                      {part.name}{" "}
                      <span className="font-semibold">
                        {part.value.toLocaleString("en-US")} ({getShare(part.value)})
                      </span>
                    </p>
                  );
                }}
              />
            )}
            {visible.map(({ name, color }, i) => {
              const left = i === 0 ? 4 : 0;
              const right = i === visible.length - 1 && sum >= total ? 4 : 0;
              return (
                <Bar
                  key={name}
                  dataKey={(row: Record<string, number>) => row[name]}
                  name={name}
                  stackId="bar"
                  fill={color}
                  stroke={visible.length > 1 ? surface : undefined}
                  radius={[left, right, right, left]}
                  isAnimationActive={false}
                />
              );
            })}
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
