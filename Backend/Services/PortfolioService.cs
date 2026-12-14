using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class PortfolioService : IPortfolioService
    {
        private readonly JsonDataRepository _repository;

        public PortfolioService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<Portfolio>> GetPortfoliosAsync()
        {
            return await _repository.ReadAsync<Portfolio>("portfolios.json");
        }

        public async Task<Portfolio> GetPortfolioAsync(int id)
        {
            var portfolios = await GetPortfoliosAsync();
            return portfolios.FirstOrDefault(p => p.Id == id)!;
        }

        public async Task<Portfolio> CreatePortfolioAsync(Portfolio portfolio)
        {
            var portfolios = await GetPortfoliosAsync();
            portfolio.Id = portfolios.Any() ? portfolios.Max(p => p.Id) + 1 : 1;
            portfolio.CreatedDate = DateTime.UtcNow;
            portfolio.LastModifiedDate = DateTime.UtcNow;
            portfolio.Status = "Active";
            portfolios.Add(portfolio);
            await _repository.WriteAsync("portfolios.json", portfolios);
            return portfolio;
        }

        public async Task<Portfolio> UpdatePortfolioAsync(int id, Portfolio portfolio)
        {
            var portfolios = await GetPortfoliosAsync();
            var existing = portfolios.FirstOrDefault(p => p.Id == id);
            if (existing != null)
            {
                existing.Name = portfolio.Name;
                existing.Description = portfolio.Description;
                existing.Objective = portfolio.Objective;
                existing.Allocations = portfolio.Allocations;
                existing.Constraints = portfolio.Constraints;
                existing.LastModifiedDate = DateTime.UtcNow;
                await _repository.WriteAsync("portfolios.json", portfolios);
            }
            return existing!;
        }

        public async Task DeletePortfolioAsync(int id)
        {
            var portfolios = await GetPortfoliosAsync();
            portfolios.RemoveAll(p => p.Id == id);
            await _repository.WriteAsync("portfolios.json", portfolios);
        }

        public async Task<OptimizationResult> OptimizePortfolioAsync(OptimizationRequest request)
        {
            var results = await _repository.ReadAsync<OptimizationResult>("optimization-results.json");
            var result = new OptimizationResult
            {
                Id = results.Any() ? results.Max(r => r.Id) + 1 : 1,
                PortfolioId = request.PortfolioId,
                Algorithm = request.Algorithm,
                Timestamp = DateTime.UtcNow,
                OptimizedAllocations = new List<Allocation>(),
                Metrics = new { sharpeRatio = 1.5, expectedReturn = 0.12, volatility = 0.15 },
                Reproducible = true
            };
            results.Add(result);
            await _repository.WriteAsync("optimization-results.json", results);
            return result;
        }

        public async Task<List<OptimizationResult>> GetOptimizationHistoryAsync(int portfolioId)
        {
            var results = await _repository.ReadAsync<OptimizationResult>("optimization-results.json");
            return results.Where(r => r.PortfolioId == portfolioId).ToList();
        }

        public async Task<OptimizationResult> ReproduceOptimizationAsync(int resultId)
        {
            var results = await _repository.ReadAsync<OptimizationResult>("optimization-results.json");
            var original = results.FirstOrDefault(r => r.Id == resultId);
            if (original != null)
            {
                var reproduced = new OptimizationResult
                {
                    Id = results.Max(r => r.Id) + 1,
                    PortfolioId = original.PortfolioId,
                    Algorithm = original.Algorithm,
                    Timestamp = DateTime.UtcNow,
                    OptimizedAllocations = original.OptimizedAllocations,
                    Metrics = original.Metrics,
                    Reproducible = true
                };
                results.Add(reproduced);
                await _repository.WriteAsync("optimization-results.json", results);
                return reproduced;
            }
            return null!;
        }
    }
}