"use client"

import { analyticsData } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { useTheme } from "next-themes"

export function AnalyticsChart() {
  const { theme } = useTheme()
  const gridColor = theme === "dark" ? "#27272a" : "#e4e4e7"
  const textColor = theme === "dark" ? "#a1a1aa" : "#71717a"

  return (
    <Card className="col-span-2">
      <CardHeader>
        <CardTitle>Revenue & Users Overview</CardTitle>
        <CardDescription>Monthly revenue and user growth for the past year</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={analyticsData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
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
            <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#colorRevenue)" name="Revenue ($)" />
            <Area type="monotone" dataKey="users" stroke="#22c55e" strokeWidth={2} fill="url(#colorUsers)" name="Users" />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
