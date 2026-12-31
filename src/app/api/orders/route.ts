import { orderSchema } from "@/lib/schemas/orderSchema";
import { supabase } from "@/lib/supabaseAdmin";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = orderSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: result.error.issues[0]?.message || "Validasi gagal" },
        { status: 400 },
      );
    }

    const { customer_name, customer_phone, items } = result.data;
    const total_price = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({ customer_name, customer_phone, total_price })
      .select("orders_id")
      .single();

    if (orderError) {
      console.error("Supabase error", orderError);
      return Response.json(
        { error: "Gagal menyimpan pesanan" },
        { status: 500 },
      );
    }

    const orderItems = items.map((item) => ({
      orders_id: order.orders_id,
      menu_name: item.menu_name,
      price: item.price,
      quantity: item.quantity,
      spice_level: item.spice_level,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      console.error("Supabase order_items error:", itemsError);
      return Response.json(
        { error: "Gagal menyimpan detail pesanan" },
        { status: 500 },
      );
    }

    return Response.json(
      { success: true, message: "Pesanan tersimpan" },
      { status: 201 },
    );
  } catch {
    return Response.json({ error: "Invalid request body" }, { status: 400 });
  }
}
