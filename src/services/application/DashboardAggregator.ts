export class DashboardAggregator {
  public static calculateGrowth(current: number, previous: number): number {
    if (previous === 0) return 100;
    return Math.round(((current - previous) / previous) * 100);
  }

  public static formatCurrency(amount: number): string {
    return `₹${amount.toLocaleString()}`;
  }
}
