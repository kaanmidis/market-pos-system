import { pool } from "../../config/db.js";

export const getDailyReport = async (company_id, date) => {
  const result = await pool.query(
    `
    SELECT
      COUNT(s.id) AS sale_count,
      COALESCE(SUM(s.total), 0) AS total_revenue
    FROM sales s
    WHERE s.company_id = $1
      AND DATE(s.created_at) = $2
    `,
    [company_id, date]
  );

  const topProducts = await pool.query(
    `
    SELECT
      p.name,
      SUM(si.quantity) AS total_sold
    FROM sale_items si
    JOIN products p ON p.id = si.product_id
    JOIN sales s ON s.id = si.sale_id
    WHERE s.company_id = $1
      AND DATE(s.created_at) = $2
    GROUP BY p.name
    ORDER BY total_sold DESC
    LIMIT 5
    `,
    [company_id, date]
  );

  return {
    summary: result.rows[0],
    top_products: topProducts.rows
  };
};

export const getInventoryByStore = async (companyId, filter, search = '') => {
    let orderBy = "p.name ASC";
    let whereClause = "p.company_id = $1";
    let params = [companyId];

    if (search) {
        whereClause += ` AND (p.name ILIKE $2 OR p.barcode ILIKE $2)`;
        params.push(`%${search}%`);
    }

    if (filter === 'low_stock') whereClause += " AND p.stock <= p.min_stock AND p.stock > 0";
    if (filter === 'out_of_stock') whereClause += " AND p.stock <= 0";
    if (filter === 'top_sellers') orderBy = "total_sold DESC";
    if (filter === 'low_sellers') orderBy = "total_sold ASC";

    const query = `
        SELECT 
            p.id, p.name, p.barcode, p.stock, p.price, p.purchase_price, p.min_stock,
            COALESCE(SUM(si.quantity), 0) as total_sold
        FROM products p
        LEFT JOIN sale_items si ON si.product_id = p.id
        WHERE ${whereClause}
        GROUP BY p.id
        ORDER BY ${orderBy}
    `;
    
    const res = await pool.query(query, params);
    return res.rows;
};

export const getStoreAnalytics = async (companyId) => {
    const summaryQuery = `
        SELECT 
            COALESCE(SUM(s.total), 0) as total_revenue,
            COUNT(s.id) as total_sales,
            COALESCE(SUM(
                (p.price - COALESCE(p.purchase_price, 0)) * si.quantity
            ), 0) as net_profit
        FROM sales s
        JOIN sale_items si ON s.id = si.sale_id
        JOIN products p ON si.product_id = p.id
        WHERE s.company_id = $1 AND s.created_at::date = CURRENT_DATE
    `;

    const chartQuery = `
        SELECT 
            TO_CHAR(created_at, 'DD/MM') as day,
            SUM(total) as daily_total
        FROM sales
        WHERE company_id = $1 AND created_at > NOW() - INTERVAL '7 days'
        GROUP BY TO_CHAR(created_at, 'DD/MM'), created_at::date
        ORDER BY created_at::date ASC
    `;

    const paymentQuery = `
        SELECT payment_method, COUNT(*) as count 
        FROM sales 
        WHERE company_id = $1 AND created_at::date = CURRENT_DATE
        GROUP BY payment_method
    `;

    const topProductsQuery = `
        SELECT p.name, SUM(si.quantity) as sold_count
        FROM sale_items si
        JOIN products p ON si.product_id = p.id
        WHERE p.company_id = $1
        GROUP BY p.name
        ORDER BY sold_count DESC
        LIMIT 5
    `;

    const summary = await pool.query(summaryQuery, [companyId]);
    const chart = await pool.query(chartQuery, [companyId]);
    const payment = await pool.query(paymentQuery, [companyId]);
    const topProducts = await pool.query(topProductsQuery, [companyId]);

    return {
        summary: summary.rows[0],
        chart: chart.rows,
        payment: payment.rows,
        topProducts: topProducts.rows
    };
};