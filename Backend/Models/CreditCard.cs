namespace CreditCardDashboard.Models
{
    public class CreditCard
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty;
        public string LastFourDigits { get; set; } = string.Empty;
        public decimal CreditLimit { get; set; }
        public decimal AvailableCredit { get; set; }
        public decimal OutstandingAmount { get; set; }
        public string Gradient { get; set; } = string.Empty;
    }
}