using CreditCardDashboard.Data;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly IDataRepository _dataRepository;

        public DashboardService(IDataRepository dataRepository)
        {
            _dataRepository = dataRepository;
        }

        public async Task<KpiData> GetKpiDataAsync()
        {
            var cards = await _dataRepository.GetCardsAsync();
            var transactions = await _dataRepository.GetTransactionsAsync();

            var currentMonth = DateTime.Now.Month;
            var currentYear = DateTime.Now.Year;

            var monthlySpend = transactions
                .Where(t => t.Date.Month == currentMonth && t.Date.Year == currentYear)
                .Sum(t => t.Amount);

            var totalCreditLimit = cards.Sum(c => c.CreditLimit);
            var availableCredit = cards.Sum(c => c.AvailableCredit);
            var outstandingAmount = cards.Sum(c => c.OutstandingAmount);

            return new KpiData
            {
                MonthlySpend = monthlySpend,
                TotalCreditLimit = totalCreditLimit,
                AvailableCredit = availableCredit,
                OutstandingAmount = outstandingAmount
            };
        }
    }
}