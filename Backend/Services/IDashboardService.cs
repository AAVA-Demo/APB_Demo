using CreditCardDashboard.Models;

namespace CreditCardDashboard.Services
{
    public interface IDashboardService
    {
        Task<KpiData> GetKpiDataAsync();
    }
}