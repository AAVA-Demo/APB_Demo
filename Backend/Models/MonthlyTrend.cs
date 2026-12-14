namespace CreditCardDashboard.Models
{
    public class MonthlyTrend
    {
        public string Month { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public decimal? OutstandingBalance { get; set; }
    }
}