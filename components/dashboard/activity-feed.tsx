import { activities } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { ArrowUpCircle, HelpCircle, XCircle, UserPlus, Download, AlertCircle, PlusCircle, CreditCard } from "lucide-react"

const typeConfig: Record<string, { icon: React.ElementType; color: string }> = {
  upgrade: { icon: ArrowUpCircle, color: "text-green-500" },
  support: { icon: HelpCircle, color: "text-blue-500" },
  cancel: { icon: XCircle, color: "text-red-500" },
  invite: { icon: UserPlus, color: "text-purple-500" },
  export: { icon: Download, color: "text-zinc-500" },
  suspend: { icon: AlertCircle, color: "text-orange-500" },
  create: { icon: PlusCircle, color: "text-indigo-500" },
  billing: { icon: CreditCard, color: "text-yellow-500" },
}

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Activity</CardTitle>
        <CardDescription>Latest actions across your platform</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => {
            const config = typeConfig[activity.type] || { icon: HelpCircle, color: "text-zinc-500" }
            const Icon = config.icon
            return (
              <div key={activity.id} className="flex items-start gap-3">
                <div className={cn("mt-0.5", config.color)}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>
                    {" "}
                    <span className="text-muted-foreground">{activity.action}</span>
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
