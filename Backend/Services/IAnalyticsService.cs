using CreditCardDashboard.Models;

namespace CreditCardDashboard.Services
{
    public interface IAnalyticsService
    {
        Task<IEnumerable<MonthlyTrend>> GetMonthlyTrendsAsync();
        Task<IEnumerable<CategorySpend>> GetCategorySpendsAsync();
        Task<IEnumerable<CardSpend>> GetCardSpendsAsync();
    }
}