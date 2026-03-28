import { statsData } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, DollarSign, Users, UserPlus, Activity } from "lucide-react"
import { cn } from "@/lib/utils"

const icons = [DollarSign, Users, UserPlus, Activity]

export function StatsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statsData.map((stat, i) => {
        const Icon = icons[i]
        const isUp = stat.trend === "up"
        const TrendIcon = isUp ? TrendingUp : TrendingDown
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Icon className="w-4 h-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className={cn(
                "flex items-center gap-1 mt-1 text-xs font-medium",
                isUp ? "text-green-500" : "text-red-500"
              )}>
                <TrendIcon className="w-3 h-3" />
                <span>{stat.change} from last month</span>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
