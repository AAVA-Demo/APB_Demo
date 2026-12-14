namespace CreditCardDashboard.Models
{
    public class CategorySpend
    {
        public string Category { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public double Percentage { get; set; }
        public int TransactionCount { get; set; }
    }
}