// Single source for the figures quoted across the site.
import { products } from './products';
import { industries } from './industries';

/** Products listed in the catalog. */
export const productCount = products.length;

/** Named industries served; "other-items" is a catch-all, not an industry. */
export const industryCount = industries.filter(i => i.slug !== 'other-items').length;

/** Revenue by financial year, in INR crores. */
export const revenueByYear = [
  { year: 2023, revenue: 38 },
  { year: 2024, revenue: 48 },
  { year: 2025, revenue: 58 },
  { year: 2026, revenue: 97 },
];

/** Years of growth between the first and last figures (FY 23 to FY 26 is 3). */
export const growthYears = revenueByYear[revenueByYear.length - 1].year - revenueByYear[0].year;
