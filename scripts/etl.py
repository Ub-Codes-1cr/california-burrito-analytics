import pandas as pd
import sqlite3
import json
import os

print("Loading Excel file...")
df = pd.read_excel('data.xlsx')
print(f"Loaded {len(df)} rows.")

df['LineRevenue'] = df['Price'] * df['Quantity']
df['Order_Datetime'] = pd.to_datetime(df['Order_Datetime'])
df['Date'] = df['Order_Datetime'].dt.strftime('%Y-%m-%d')
df['Month'] = df['Order_Datetime'].dt.strftime('%Y-%m')
df['Hour'] = df['Order_Datetime'].dt.hour
df['DayOfWeek'] = df['Order_Datetime'].dt.day_name()

db_path = 'analytics.db'
if os.path.exists(db_path):
    os.remove(db_path)

conn = sqlite3.connect(db_path)
df.to_sql('orders', conn, if_exists='replace', index=False)

cursor = conn.cursor()
cursor.execute('CREATE INDEX idx_datetime ON orders(Order_Datetime);')
cursor.execute('CREATE INDEX idx_outlet ON orders(Outlet_Name);')
cursor.execute('CREATE INDEX idx_group ON orders([Group]);')
cursor.execute('CREATE INDEX idx_ordertype ON orders(Order_Type);')
cursor.execute('CREATE INDEX idx_settlement ON orders(Settlement);')
cursor.execute('CREATE INDEX idx_billno ON orders(BillNo);')
conn.commit()

print("Created SQLite database with indexes.")

# Precompute dashboard metrics for fallback / instant load
total_records = int(len(df))
total_orders = int(df['BillNo'].nunique())
total_revenue = float(df['LineRevenue'].sum())
avg_order_value = float(total_revenue / total_orders) if total_orders > 0 else 0
total_items_sold = int(df['Quantity'].sum())

outlet_perf = df.groupby('Outlet_Name').agg(
    revenue=('LineRevenue', 'sum'),
    orders=('BillNo', 'nunique'),
    quantity=('Quantity', 'sum')
).reset_index().to_dict(orient='records')

group_perf = df.groupby('Group').agg(
    revenue=('LineRevenue', 'sum'),
    quantity=('Quantity', 'sum')
).reset_index().to_dict(orient='records')

top_items = df.groupby(['Item', 'Group']).agg(
    revenue=('LineRevenue', 'sum'),
    quantity=('Quantity', 'sum')
).reset_index().sort_values(by='revenue', ascending=False).head(10).to_dict(orient='records')

order_type_perf = df.groupby('Order_Type').agg(
    revenue=('LineRevenue', 'sum'),
    orders=('BillNo', 'nunique')
).reset_index().to_dict(orient='records')

settlement_perf = df.groupby('Settlement').agg(
    revenue=('LineRevenue', 'sum'),
    orders=('BillNo', 'nunique')
).reset_index().to_dict(orient='records')

daily_trends = df.groupby('Date').agg(
    revenue=('LineRevenue', 'sum'),
    orders=('BillNo', 'nunique')
).reset_index().to_dict(orient='records')

hourly_trends = df.groupby('Hour').agg(
    revenue=('LineRevenue', 'sum'),
    orders=('BillNo', 'nunique')
).reset_index().to_dict(orient='records')

summary_data = {
    'summary': {
        'total_records': total_records,
        'total_orders': total_orders,
        'total_revenue': total_revenue,
        'avg_order_value': avg_order_value,
        'total_items_sold': total_items_sold,
        'date_min': str(df['Date'].min()),
        'date_max': str(df['Date'].max())
    },
    'outlets': [str(x) for x in df['Outlet_Name'].unique()],
    'groups': [str(x) for x in df['Group'].unique()],
    'order_types': [str(x) for x in df['Order_Type'].unique()],
    'settlements': [str(x) for x in df['Settlement'].unique()],
    'outlet_perf': outlet_perf,
    'group_perf': group_perf,
    'top_items': top_items,
    'order_type_perf': order_type_perf,
    'settlement_perf': settlement_perf,
    'daily_trends': daily_trends,
    'hourly_trends': hourly_trends
}

with open('summary.json', 'w') as f:
    json.dump(summary_data, f, indent=2)

print("ETL Process finished successfully. analytics.db and summary.json generated.")
conn.close()
