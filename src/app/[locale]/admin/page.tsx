"use client";

import { useEffect, useState } from "react";
import { MailIcon, ShoppingBagIcon } from "lucide-react";

import { AppSidebar } from "@/components/ui/app-sidebar";
import { type AdminTab } from "@/components/ui/nav-main";
import { SectionCards } from "@/components/ui/section-cards";
import { SiteHeader } from "@/components/ui/site-header";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { formatRupiah } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { useRouter } from "@/i18n/navigation";

export interface OrderItem {
  order_items_id: string;
  orders_id: string;
  menu_name: string;
  price: number;
  quantity: number;
  spice_level: string;
  created_at: string;
}

export interface Order {
  orders_id: string;
  customer_name: string;
  customer_phone: string;
  total_price: number;
  status: string;
  created_at: string;
  order_items?: OrderItem[];
}

export interface ContactMessage {
  contact_messages_id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

function formatDate(dateString: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(dateString));
}

function getStatusBadgeClass(status: string) {
  switch (status.toLowerCase()) {
    case "completed":
    case "selesai":
      return "bg-emerald-600/15 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200";
    case "cancelled":
    case "batal":
      return "bg-red-600/15 text-red-800 dark:bg-red-500/20 dark:text-red-200";
    default:
      return "bg-orange-600/15 text-orange-800 dark:bg-orange-500/25 dark:text-orange-100";
  }
}

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("orders");

  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [userEmail, setUserEmail] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadDashboard() {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        router.replace("/admin/login");
        return;
      }

      setUserEmail(session.user.email ?? "");

      const [ordersRes, messagesRes] = await Promise.all([
        supabase
          .from("orders")
          .select("*, order_items(*)")
          .order("created_at", { ascending: false }),
        supabase
          .from("contact_messages")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

      if (!ordersRes.error && ordersRes.data) {
        setOrders(ordersRes.data as Order[]);
      }
      if (!messagesRes.error && messagesRes.data) {
        setMessages(messagesRes.data as ContactMessage[]);
      }
      setLoading(false);
    }

    loadDashboard();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  };

  const totalRevenue = orders.reduce(
    (sum, order) => sum + Number(order.total_price),
    0,
  );
  const pendingOrders = orders.filter(
    (order) => order.status.toLowerCase() === "pending",
  ).length;

  const headerTitle =
    activeTab === "orders" ? "Daftar Pesanan" : "Pesan Kontak";

  if (loading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-orange-50 text-red-950 dark:bg-red-950 dark:text-white">
        Memuat dashboard...
      </div>
    );
  }

  return (
    <SidebarProvider
      className="bg-orange-50 dark:bg-red-950"
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 68)",
          "--header-height": "calc(var(--spacing) * 14)",
        } as React.CSSProperties
      }
    >
      <AppSidebar
        variant="inset"
        activeTab={activeTab}
        onTabChange={setActiveTab}
        ordersCount={orders.length}
        messagesCount={messages.length}
        userEmail={userEmail}
        onLogout={handleLogout}
      />

      <SidebarInset className="bg-orange-50/70 text-red-950 dark:bg-red-900/60 dark:text-white md:border md:border-red-950/10 dark:md:border-white/10">
        <SiteHeader title={headerTitle} />

        <div className="flex flex-1 flex-col">
          <div className="@container/main flex flex-1 flex-col gap-4 py-4 md:gap-6 md:py-6">
            <SectionCards
              totalOrders={orders.length}
              totalRevenue={totalRevenue}
              pendingOrders={pendingOrders}
              totalMessages={messages.length}
            />

            <div className="px-4 lg:px-6">
              <Tabs
                value={activeTab}
                onValueChange={(value) => setActiveTab(value as AdminTab)}
                className="gap-4"
              >
                <TabsList className="h-10 bg-orange-200/70 p-1 dark:bg-red-950">
                  <TabsTrigger
                    value="orders"
                    className="cursor-pointer px-4 text-red-950/75 data-active:bg-red-950 data-active:text-white dark:text-white/75 dark:data-active:bg-orange-600 dark:data-active:text-white"
                  >
                    <ShoppingBagIcon className="size-4" />
                    Pesanan ({orders.length})
                  </TabsTrigger>
                  <TabsTrigger
                    value="messages"
                    className="cursor-pointer px-4 text-red-950/75 data-active:bg-red-950 data-active:text-white dark:text-white/75 dark:data-active:bg-orange-600 dark:data-active:text-white"
                  >
                    <MailIcon className="size-4" />
                    Pesan Kontak ({messages.length})
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="orders">
                  <Card className="border border-red-950/10 bg-orange-100 text-red-950 shadow-sm ring-0 dark:border-white/10 dark:bg-red-950 dark:text-white">
                    <CardHeader className="border-b border-red-950/10 dark:border-white/10">
                      <CardTitle className="text-lg font-bold">
                        Pesanan Masuk
                      </CardTitle>
                      <CardDescription className="text-red-900/75 dark:text-orange-100/75">
                        Semua pesanan pelanggan yang dikirim melalui halaman
                        keranjang.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      {orders.length === 0 ? (
                        <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
                          <ShoppingBagIcon className="size-10 text-red-950/40 dark:text-orange-200/50" />
                          <p className="font-semibold text-red-950 dark:text-white">
                            Belum ada pesanan masuk
                          </p>
                          <p className="max-w-sm text-sm text-red-900/70 dark:text-orange-100/70">
                            Pesanan baru dari pelanggan akan muncul di sini
                            setelah data Supabase dihubungkan.
                          </p>
                        </div>
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow className="border-red-950/10 hover:bg-transparent dark:border-white/10">
                              <TableHead className="px-4 font-semibold text-red-950 dark:text-orange-100">
                                Pelanggan
                              </TableHead>
                              <TableHead className="px-4 font-semibold text-red-950 dark:text-orange-100">
                                Menu
                              </TableHead>
                              <TableHead className="px-4 font-semibold text-red-950 dark:text-orange-100">
                                Total
                              </TableHead>
                              <TableHead className="px-4 font-semibold text-red-950 dark:text-orange-100">
                                Status
                              </TableHead>
                              <TableHead className="px-4 text-right font-semibold text-red-950 dark:text-orange-100">
                                Waktu
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {orders.map((order) => (
                              <TableRow
                                key={order.orders_id}
                                className="border-red-950/10 hover:bg-orange-200/40 dark:border-white/10 dark:hover:bg-red-900/50"
                              >
                                <TableCell className="px-4 py-3 align-top">
                                  <div className="font-semibold">
                                    {order.customer_name}
                                  </div>
                                  <div className="text-xs text-red-900/70 dark:text-orange-100/70">
                                    {order.customer_phone}
                                  </div>
                                </TableCell>
                                <TableCell className="px-4 py-3 align-top whitespace-normal">
                                  <ul className="space-y-1 text-sm">
                                    {(order.order_items ?? []).map((item) => (
                                      <li key={item.order_items_id}>
                                        {item.menu_name} x{item.quantity}
                                        {item.spice_level &&
                                          item.spice_level !== "-" && (
                                            <span className="text-xs text-red-900/70 dark:text-orange-100/70">
                                              {" "}
                                              (Lv. {item.spice_level})
                                            </span>
                                          )}
                                      </li>
                                    ))}
                                  </ul>
                                </TableCell>
                                <TableCell className="px-4 py-3 align-top font-semibold tabular-nums">
                                  {formatRupiah(order.total_price)}
                                </TableCell>
                                <TableCell className="px-4 py-3 align-top">
                                  <Badge
                                    className={getStatusBadgeClass(
                                      order.status,
                                    )}
                                  >
                                    {order.status}
                                  </Badge>
                                </TableCell>
                                <TableCell className="px-4 py-3 text-right align-top text-xs text-red-900/70 dark:text-orange-100/70">
                                  {formatDate(order.created_at)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="messages">
                  <Card className="border border-red-950/10 bg-orange-100 text-red-950 shadow-sm ring-0 dark:border-white/10 dark:bg-red-950 dark:text-white">
                    <CardHeader className="border-b border-red-950/10 dark:border-white/10">
                      <CardTitle className="text-lg font-bold">
                        Pesan Kontak
                      </CardTitle>
                      <CardDescription className="text-red-900/75 dark:text-orange-100/75">
                        Daftar pesan yang dikirim pengunjung melalui formulir
                        Hubungi Kami.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      {messages.length === 0 ? (
                        <div className="flex flex-col items-center justify-center gap-2 px-6 py-16 text-center">
                          <MailIcon className="size-10 text-red-950/40 dark:text-orange-200/50" />
                          <p className="font-semibold text-red-950 dark:text-white">
                            Belum ada pesan masuk
                          </p>
                          <p className="max-w-sm text-sm text-red-900/70 dark:text-orange-100/70">
                            Pesan baru dari formulir kontak akan muncul di sini
                            setelah data Supabase dihubungkan.
                          </p>
                        </div>
                      ) : (
                        <Table>
                          <TableHeader>
                            <TableRow className="border-red-950/10 hover:bg-transparent dark:border-white/10">
                              <TableHead className="px-4 font-semibold text-red-950 dark:text-orange-100">
                                Pengirim
                              </TableHead>
                              <TableHead className="px-4 font-semibold text-red-950 dark:text-orange-100">
                                Pesan
                              </TableHead>
                              <TableHead className="px-4 text-right font-semibold text-red-950 dark:text-orange-100">
                                Waktu
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {messages.map((msg) => (
                              <TableRow
                                key={msg.contact_messages_id}
                                className="border-red-950/10 hover:bg-orange-200/40 dark:border-white/10 dark:hover:bg-red-900/50"
                              >
                                <TableCell className="px-4 py-3 align-top">
                                  <div className="font-semibold">
                                    {msg.name}
                                  </div>
                                  <div className="text-xs text-red-900/70 dark:text-orange-100/70">
                                    {msg.email}
                                  </div>
                                </TableCell>
                                <TableCell className="max-w-md px-4 py-3 align-top whitespace-normal text-sm">
                                  {msg.message}
                                </TableCell>
                                <TableCell className="px-4 py-3 text-right align-top text-xs text-red-900/70 dark:text-orange-100/70">
                                  {formatDate(msg.created_at)}
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      )}
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
