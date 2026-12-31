"use client";

import {
  Card,
  CardAction,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatRupiah } from "@/lib/utils";
import {
  ClockIcon,
  MailIcon,
  ShoppingBagIcon,
  WalletIcon,
} from "lucide-react";

export function SectionCards({
  totalOrders = 0,
  totalRevenue = 0,
  pendingOrders = 0,
  totalMessages = 0,
}: {
  totalOrders?: number;
  totalRevenue?: number;
  pendingOrders?: number;
  totalMessages?: number;
}) {
  const stats = [
    {
      label: "Total Pesanan",
      value: String(totalOrders),
      icon: ShoppingBagIcon,
    },
    {
      label: "Total Pendapatan",
      value: String(formatRupiah(totalRevenue)),
      icon: WalletIcon,
    },
    {
      label: "Menunggu Diproses",
      value: String(pendingOrders),
      icon: ClockIcon,
    },
    {
      label: "Pesan Masuk",
      value: String(totalMessages),
      icon: MailIcon,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 px-4 lg:px-6 @xl/main:grid-cols-2 @5xl/main:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <Card
            key={stat.label}
            className="@container/card border border-red-950/10 bg-orange-100 text-red-950 shadow-sm ring-0 dark:border-white/10 dark:bg-red-950 dark:text-white"
          >
            <CardHeader>
              <CardDescription className="font-medium text-red-900/75 dark:text-orange-100/75">
                {stat.label}
              </CardDescription>
              <CardTitle className="text-2xl font-extrabold tabular-nums text-red-950 @[250px]/card:text-3xl dark:text-white">
                {stat.value}
              </CardTitle>
              <CardAction>
                <div className="flex size-9 items-center justify-center rounded-xl bg-orange-200 text-red-950 dark:bg-orange-600 dark:text-white">
                  <Icon className="size-4" />
                </div>
              </CardAction>
            </CardHeader>
          </Card>
        );
      })}
    </div>
  );
}
