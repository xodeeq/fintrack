import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, TrendingDown, TrendingUp } from "lucide-react";
import { DashboardSummary } from "@/lib/types";

interface SummaryCardsProps {
  summary: DashboardSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      title: "Total Balance",
      value: `$${summary.totalBalance.toLocaleString()}`,
      change: summary.balanceChange,
      changeText: `${summary.balanceChange > 0 ? "+" : ""}${
        summary.balanceChange
      }%`,
    },
    {
      title: "Total Credits",
      value: `$${summary.totalCredits.toLocaleString()}`,
      change: summary.creditsChange,
      changeText: `${summary.creditsChange > 0 ? "+" : ""}${
        summary.creditsChange
      }%`,
    },
    {
      title: "Total Debits",
      value: `$${summary.totalDebits.toLocaleString()}`,
      change: summary.debitsChange,
      changeText: `${summary.debitsChange > 0 ? "+" : ""}${
        summary.debitsChange
      }%`,
    },
    {
      title: "Transactions",
      value: summary.transactionCount.toString(),
      change: summary.transactionChange,
      changeText: `${summary.transactionChange > 0 ? "+" : ""}${
        summary.transactionChange
      }%`,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={index} className="bg-gray-50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">
              {card.title}
            </CardTitle>
            <Button variant="ghost" size="icon" className="h-4 w-4">
              <MoreHorizontal className="h-3 w-3" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <div className="flex items-center text-xs">
              {card.change > 0 ? (
                <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
              ) : (
                <TrendingDown className="h-3 w-3 text-red-600 mr-1" />
              )}
              <span
                className={card.change > 0 ? "text-green-600" : "text-red-600"}
              >
                {card.changeText}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
