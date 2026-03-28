"use client"

import { revenueData } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { useTheme } from "next-themes"

export function RevenueChart() {
  const { theme } = useTheme()
  const gridColor = theme === "dark" ? "#27272a" : "#e4e4e7"
  const textColor = theme === "dark" ? "#a1a1aa" : "#71717a"

  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Breakdown</CardTitle>
        <CardDescription>SaaS vs services revenue</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="month" tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: textColor, fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{
                backgroundColor: theme === "dark" ? "#18181b" : "#fff",
                border: "1px solid " + (theme === "dark" ? "#27272a" : "#e4e4e7"),
                borderRadius: "8px",
                color: theme === "dark" ? "#fff" : "#000",
              }}
            />
            <Legend />
            <Bar dataKey="saas" fill="#6366f1" radius={[4, 4, 0, 0]} name="SaaS" />
            <Bar dataKey="services" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Services" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
