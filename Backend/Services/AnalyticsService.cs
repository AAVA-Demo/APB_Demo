using CreditCardDashboard.Data;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Services
{
    public class AnalyticsService : IAnalyticsService
    {
        private readonly IDataRepository _dataRepository;

        public AnalyticsService(IDataRepository dataRepository)
        {
            _dataRepository = dataRepository;
        }

        public async Task<IEnumerable<MonthlyTrend>> GetMonthlyTrendsAsync()
        {
            var transactions = await _dataRepository.GetTransactionsAsync();
            var cards = await _dataRepository.GetCardsAsync();

            var monthlyTrends = transactions
                .GroupBy(t => new { t.Date.Year, t.Date.Month })
                .Select(g => new MonthlyTrend
                {
                    Month = $"{g.Key.Year}-{g.Key.Month:D2}",
                    Amount = g.Sum(t => t.Amount),
                    OutstandingBalance = cards.Sum(c => c.OutstandingAmount)
                })
                .OrderBy(t => t.Month)
                .Take(6)
                .ToList();

            return monthlyTrends;
        }

        public async Task<IEnumerable<CategorySpend>> GetCategorySpendsAsync()
        {
            var transactions = await _dataRepository.GetTransactionsAsync();
            var totalAmount = transactions.Sum(t => t.Amount);

            var categorySpends = transactions
                .GroupBy(t => t.Category)
                .Select(g => new CategorySpend
                {
                    Category = g.Key,
                    Amount = g.Sum(t => t.Amount),
                    Percentage = totalAmount > 0 ? Math.Round((g.Sum(t => t.Amount) / totalAmount) * 100, 2) : 0,
                    TransactionCount = g.Count()
                })
                .OrderByDescending(c => c.Amount)
                .ToList();

            return categorySpends;
        }

        public async Task<IEnumerable<CardSpend>> GetCardSpendsAsync()
        {
            var transactions = await _dataRepository.GetTransactionsAsync();
            var cards = await _dataRepository.GetCardsAsync();

            var cardSpends = transactions
                .GroupBy(t => t.CardId)
                .Select(g =>
                {
                    var card = cards.FirstOrDefault(c => c.Id == g.Key);
                    return new CardSpend
                    {
                        CardName = card?.Name ?? "Unknown",
                        Amount = g.Sum(t => t.Amount),
                        Color = card?.Gradient ?? "#667eea"
                    };
                })
                .OrderByDescending(c => c.Amount)
                .ToList();

            return cardSpends;
        }
    }
}