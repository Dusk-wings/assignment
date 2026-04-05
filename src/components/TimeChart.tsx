"use client";

import React, { useMemo, useState } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format, parseISO, subDays, subMonths, startOfDay, startOfMonth, eachDayOfInterval, eachMonthOfInterval } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

// Using theme variables directly as explicit color values.
// --color-income resolves to --primary (green) and --color-expense to --destructive (red).
const chartConfig = {
  income: {
    label: "Income",
    theme: {
      light: "oklch(0.527 0.154 150.069)",  // --primary light
      dark:  "oklch(0.723 0.219 149.579)",  // --primary dark (brighter green)
    },
  },
  expense: {
    label: "Expense",
    theme: {
      light: "oklch(0.577 0.245 27.325)",   // --destructive light (red)
      dark:  "oklch(0.704 0.191 22.216)",   // --destructive dark (red)
    },
  },
} satisfies ChartConfig;

type Timeframe = "7d" | "30d" | "3m" | "all";

function TimeChart() {
  const transactions = useSelector((state: RootState) => state.transaction.transactions);
  const [timeframe, setTimeframe] = useState<Timeframe>("3m");

  const chartData = useMemo(() => {
    const today = startOfDay(new Date());

    if (timeframe === "7d" || timeframe === "30d") {
      // ── Daily grouping ──────────────────────────────────────────────────
      const days = timeframe === "7d" ? 7 : 30;
      // Build ordered array of day-keys from oldest to newest
      const dayKeys: string[] = eachDayOfInterval({
        start: subDays(today, days - 1),
        end: today,
      }).map(d => format(d, "yyyy-MM-dd"));

      const dailyData: Record<string, { income: number; expense: number }> = {};
      dayKeys.forEach(k => { dailyData[k] = { income: 0, expense: 0 }; });

      transactions.forEach(t => {
        if (dailyData[t.date] !== undefined) {
          if (t.type === "income") dailyData[t.date].income += t.amount;
          else dailyData[t.date].expense += t.amount;
        }
      });

      // Return in chronological order (dayKeys is already sorted asc)
      return dayKeys.map(date => ({
        label: format(parseISO(date), "MMM dd"),
        income: dailyData[date].income,
        expense: dailyData[date].expense,
      }));

    } else {
      // ── Monthly grouping ─────────────────────────────────────────────────
      const cutoffDate =
        timeframe === "3m"
          ? startOfMonth(subMonths(today, 2))   // beginning of 3 months ago
          : startOfMonth(subMonths(today, 11));  // "all time" = last 12 months max

      // Build ordered month keys from cutoff → today
      const monthKeys: string[] = eachMonthOfInterval({
        start: cutoffDate,
        end: today,
      }).map(m => format(m, "yyyy-MM"));

      const monthlyData: Record<string, { income: number; expense: number }> = {};
      monthKeys.forEach(k => { monthlyData[k] = { income: 0, expense: 0 }; });

      transactions.forEach(t => {
        const key = t.date.slice(0, 7); // "yyyy-MM"
        if (monthlyData[key] !== undefined) {
          if (t.type === "income") monthlyData[key].income += t.amount;
          else monthlyData[key].expense += t.amount;
        }
      });

      // Return in chronological order (monthKeys is already sorted asc)
      return monthKeys.map(key => ({
        label: format(parseISO(`${key}-01`), "MMM yy"),
        income: monthlyData[key].income,
        expense: monthlyData[key].expense,
      }));
    }
  }, [transactions, timeframe]);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-7">
        <CardTitle className="text-base font-semibold">Cash Flow Comparison</CardTitle>
        <Select value={timeframe} onValueChange={(v) => setTimeframe(v as Timeframe)}>
          <SelectTrigger className="w-[130px] h-8 text-xs">
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 Days</SelectItem>
            <SelectItem value="30d">Last 30 Days</SelectItem>
            <SelectItem value="3m">Last 3 Months</SelectItem>
            <SelectItem value="all">Last 12 Months</SelectItem>
          </SelectContent>
        </Select>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        <ChartContainer config={chartConfig} className="aspect-auto h-[300px] w-full">
          <AreaChart data={chartData} margin={{ left: 12, right: 12 }}>
            <defs>
              <linearGradient id="fillIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="var(--color-income)"  stopOpacity={0.5} />
                <stop offset="95%" stopColor="var(--color-income)"  stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="fillExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor="var(--color-expense)" stopOpacity={0.5} />
                <stop offset="95%" stopColor="var(--color-expense)" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} strokeDasharray="3 3" />
            <XAxis
              dataKey="label"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={20}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={(v) => v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            {/* Income renders LAST so it sits on top visually */}
            <Area
              dataKey="expense"
              type="monotone"
              fill="url(#fillExpense)"
              stroke="var(--color-expense)"
              strokeWidth={2}
            />
            <Area
              dataKey="income"
              type="monotone"
              fill="url(#fillIncome)"
              stroke="var(--color-income)"
              strokeWidth={2}
            />
            <ChartLegend content={<ChartLegendContent />} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

export default TimeChart;