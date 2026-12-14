namespace CreditCardDashboard.Models
{
    public class KpiData
    {
        public decimal MonthlySpend { get; set; }
        public decimal TotalCreditLimit { get; set; }
        public decimal AvailableCredit { get; set; }
        public decimal OutstandingAmount { get; set; }
    }
}