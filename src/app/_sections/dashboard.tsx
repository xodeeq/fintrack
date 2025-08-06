import { Icons } from "@/components/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dot } from "lucide-react";
import React from "react";
import { SummaryCards } from "./summary-cards";
import { getDashboardData } from "@/lib/data";
import { TransactionTable } from "./transaction-table";

export default async function Dashboard() {
  const { summary, transactions } = await getDashboardData();
  return (
    <div className="py-8 space-y-7 w-full max-w-4xl lg:max-w-5xl xl:max-w-6xl ml-auto">
      <div className="flex justify-between">
        <div className="flex items-center gap-4">
          <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
            Wallet Ledger
          </h1>

          <Badge className="bg-gray-200 text-[#1B2528]">
            <Dot className="text-[#34616F] size-2" />
            Active
          </Badge>
        </div>

        <div className="flex gap-3 items-center">
          <Button className="rounded-2xl bg-[#4B8B9F] text-[#020303]">
            Share
          </Button>

          <Button size={"icon"} variant={"outline"} className="rounded-full">
            <Icons.dots />
          </Button>
        </div>
      </div>

      <div className="flex gap-3 items-center">
        <div className="*:data-[slot=avatar]:ring-background flex -space-x-2 *:data-[slot=avatar]:ring-2">
          <Avatar>
            <AvatarImage src="/images/profile.png" alt="@shadcn" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src="/images/profile.png" alt="@leerob" />
            <AvatarFallback>LR</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src="/images/profile.png" alt="@evilrabbit" />
            <AvatarFallback>ER</AvatarFallback>
          </Avatar>
        </div>

        <p className="">Ava, Liam, Noah +12 others</p>
      </div>

      <div className="space-y-7">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>
          <hr className="w-full" />

          <TabsContent value="overview" className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-4">Summary</h2>
              <SummaryCards summary={summary} />
            </div>

            <div>
              <TransactionTable transactions={transactions} />
            </div>
          </TabsContent>

          <TabsContent value="transactions">
            <TransactionTable transactions={transactions} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
