using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IPortfolioService
    {
        Task<List<Portfolio>> GetPortfoliosAsync();
        Task<Portfolio> GetPortfolioAsync(int id);
        Task<Portfolio> CreatePortfolioAsync(Portfolio portfolio);
        Task<Portfolio> UpdatePortfolioAsync(int id, Portfolio portfolio);
        Task DeletePortfolioAsync(int id);
        Task<OptimizationResult> OptimizePortfolioAsync(OptimizationRequest request);
        Task<List<OptimizationResult>> GetOptimizationHistoryAsync(int portfolioId);
        Task<OptimizationResult> ReproduceOptimizationAsync(int resultId);
    }
}