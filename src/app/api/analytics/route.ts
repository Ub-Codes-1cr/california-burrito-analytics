import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const outlet = searchParams.get('outlet');
    const group = searchParams.get('group');
    const orderType = searchParams.get('orderType');
    const settlement = searchParams.get('settlement');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');

    const summaryPath = path.join(process.cwd(), 'summary.json');
    if (!fs.existsSync(summaryPath)) {
      return NextResponse.json({ error: 'Summary data not found' }, { status: 404 });
    }

    const rawData = fs.readFileSync(summaryPath, 'utf8');
    const data = JSON.parse(rawData);

    try {
      const Database = require('better-sqlite3');
      const dbPath = path.join(process.cwd(), 'analytics.db');
      if (fs.existsSync(dbPath)) {
        const db = new Database(dbPath, { readonly: true });

        let conditions: string[] = [];
        let params: any[] = [];

        if (outlet && outlet !== 'All Outlets') {
          conditions.push('Outlet_Name = ?');
          params.push(outlet);
        }
        if (group && group !== 'All Categories') {
          conditions.push('[Group] = ?');
          params.push(group);
        }
        if (orderType && orderType !== 'All Order Types') {
          conditions.push('Order_Type = ?');
          params.push(orderType);
        }
        if (settlement && settlement !== 'All Settlements') {
          conditions.push('Settlement = ?');
          params.push(settlement);
        }
        if (startDate) {
          conditions.push('Date >= ?');
          params.push(startDate);
        }
        if (endDate) {
          conditions.push('Date <= ?');
          params.push(endDate);
        }

        const whereClause = conditions.length > 0 ? 'WHERE ' + conditions.join(' AND ') : '';

        const summaryRow = db.prepare(`
          SELECT 
            COUNT(*) as total_records,
            COUNT(DISTINCT BillNo) as total_orders,
            COALESCE(SUM(LineRevenue), 0) as total_revenue,
            COALESCE(SUM(Quantity), 0) as total_items_sold,
            MIN(Date) as date_min,
            MAX(Date) as date_max
          FROM orders ${whereClause}
        `).get(...params);

        summaryRow.avg_order_value = summaryRow.total_orders > 0 
          ? summaryRow.total_revenue / summaryRow.total_orders 
          : 0;

        const outletPerf = db.prepare(`
          SELECT Outlet_Name, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders, COALESCE(SUM(Quantity),0) as quantity
          FROM orders ${whereClause}
          GROUP BY Outlet_Name
          ORDER BY revenue DESC
        `).all(...params);

        const groupPerf = db.prepare(`
          SELECT [Group] as [Group], COALESCE(SUM(LineRevenue),0) as revenue, COALESCE(SUM(Quantity),0) as quantity
          FROM orders ${whereClause}
          GROUP BY [Group]
          ORDER BY revenue DESC
        `).all(...params);

        const topItems = db.prepare(`
          SELECT Item, [Group], COALESCE(SUM(LineRevenue),0) as revenue, COALESCE(SUM(Quantity),0) as quantity, AVG(Price) as avg_price
          FROM orders ${whereClause}
          GROUP BY Item, [Group]
          ORDER BY revenue DESC
          LIMIT 10
        `).all(...params);

        const bottomItems = db.prepare(`
          SELECT Item, [Group], COALESCE(SUM(LineRevenue),0) as revenue, COALESCE(SUM(Quantity),0) as quantity
          FROM orders ${whereClause}
          GROUP BY Item, [Group]
          ORDER BY revenue ASC
          LIMIT 5
        `).all(...params);

        const orderTypePerf = db.prepare(`
          SELECT Order_Type, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders
          FROM orders ${whereClause}
          GROUP BY Order_Type
        `).all(...params);

        const settlementPerf = db.prepare(`
          SELECT Settlement, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders
          FROM orders ${whereClause}
          GROUP BY Settlement
        `).all(...params);

        const dailyTrends = db.prepare(`
          SELECT Date, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders
          FROM orders ${whereClause}
          GROUP BY Date
          ORDER BY Date ASC
        `).all(...params);

        const monthlyTrends = db.prepare(`
          SELECT Month, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders
          FROM orders ${whereClause}
          GROUP BY Month
          ORDER BY Month ASC
        `).all(...params);

        const hourlyTrends = db.prepare(`
          SELECT Hour, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders
          FROM orders ${whereClause}
          GROUP BY Hour
          ORDER BY Hour ASC
        `).all(...params);

        const dayOfWeekTrends = db.prepare(`
          SELECT DayOfWeek, COALESCE(SUM(LineRevenue),0) as revenue, COUNT(DISTINCT BillNo) as orders
          FROM orders ${whereClause}
          GROUP BY DayOfWeek
          ORDER BY revenue DESC
        `).all(...params);

        const outletOrderType = db.prepare(`
          SELECT Outlet_Name, Order_Type, COALESCE(SUM(LineRevenue),0) as revenue
          FROM orders ${whereClause}
          GROUP BY Outlet_Name, Order_Type
        `).all(...params);

        const quantityDistribution = db.prepare(`
          SELECT Quantity, COUNT(*) as frequency
          FROM orders ${whereClause}
          GROUP BY Quantity
          ORDER BY Quantity ASC
        `).all(...params);

        const priceBuckets = db.prepare(`
          SELECT 
            CASE 
              WHEN Price < 100 THEN '< ₹100'
              WHEN Price BETWEEN 100 AND 199 THEN '₹100 - ₹199'
              WHEN Price BETWEEN 200 AND 299 THEN '₹200 - ₹299'
              ELSE '₹300+'
            END as PriceRange,
            COALESCE(SUM(LineRevenue),0) as revenue,
            COUNT(*) as items_count
          FROM orders ${whereClause}
          GROUP BY PriceRange
          ORDER BY revenue DESC
        `).all(...params);

        const aovByOutlet = db.prepare(`
          SELECT Outlet_Name, COALESCE(SUM(LineRevenue),0) / COUNT(DISTINCT BillNo) as aov
          FROM orders ${whereClause}
          GROUP BY Outlet_Name
          ORDER BY aov DESC
        `).all(...params);

        db.close();

        return NextResponse.json({
          summary: summaryRow,
          outlets: data.outlets,
          groups: data.groups,
          order_types: data.order_types,
          settlements: data.settlements,
          outlet_perf: outletPerf,
          group_perf: groupPerf,
          top_items: topItems,
          bottom_items: bottomItems,
          order_type_perf: orderTypePerf,
          settlement_perf: settlementPerf,
          daily_trends: dailyTrends,
          monthly_trends: monthlyTrends,
          hourly_trends: hourlyTrends,
          day_of_week_trends: dayOfWeekTrends,
          outlet_order_type: outletOrderType,
          quantity_distribution: quantityDistribution,
          price_buckets: priceBuckets,
          aov_by_outlet: aovByOutlet,
          isFiltered: conditions.length > 0
        });
      }
    } catch (dbErr) {
      console.warn('SQLite dynamic query fallback to summary.json:', dbErr);
    }

    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
