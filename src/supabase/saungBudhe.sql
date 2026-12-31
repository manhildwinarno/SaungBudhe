create table contact_messages (
    contact_messages_id uuid default gen_random_uuid() primary key,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ default now()
);

create table orders (
    orders_id uuid default gen_random_uuid() primary key,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    total_price INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ default now()
);

create table order_items (
    order_items_id uuid default gen_random_uuid() primary key,
    menu_name TEXT NOT NULL,
    price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    spice_level TEXT NOT NULL,
    created_at TIMESTAMPTZ default now(),
    
    orders_id uuid NOT NULL, constraint fk_orders FOREIGN KEY (orders_id) REFERENCES orders(orders_id)
);