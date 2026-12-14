using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class AnalyticsService : IAnalyticsService
    {
        private readonly JsonDataRepository _repository;

        public AnalyticsService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<AnalyticsResult> CalculateAnalyticsAsync(AnalyticsRequest request)
        {
            return await Task.FromResult(new AnalyticsResult
            {
                PortfolioId = request.PortfolioId,
                Timestamp = DateTime.UtcNow,
                Risk = new RiskMetrics
                {
                    Volatility = 15.5,
                    Var = 0.05,
                    Cvar = 0.08,
                    SharpeRatio = 1.2
                },
                Performance = new PerformanceMetrics
                {
                    Returns = 8.5,
                    CumulativeReturns = 25.3,
                    Alpha = 0.02,
                    Beta = 1.1
                },
                Exposures = new ExposureMetrics
                {
                    SectorExposure = new Dictionary<string, double> { { "Technology", 35 }, { "Finance", 25 }, { "Healthcare", 20 } },
                    GeographicExposure = new Dictionary<string, double> { { "North America", 60 }, { "Europe", 25 }, { "Asia", 15 } },
                    AssetClassExposure = new Dictionary<string, double> { { "Equities", 70 }, { "Bonds", 20 }, { "Alternatives", 10 } }
                }
            });
        }

        public async Task<List<Scenario>> GetScenariosAsync()
        {
            return await _repository.ReadAsync<Scenario>("scenarios.json");
        }

        public async Task<List<ScenarioAnalysisResult>> RunScenarioAnalysisAsync(ScenarioAnalysisRequest request)
        {
            var scenarios = await GetScenariosAsync();
            var results = new List<ScenarioAnalysisResult>();

            foreach (var scenarioId in request.ScenarioIds)
            {
                var scenario = scenarios.FirstOrDefault(s => s.Id == scenarioId);
                if (scenario != null)
                {
                    results.Add(new ScenarioAnalysisResult
                    {
                        PortfolioId = request.PortfolioId,
                        ScenarioId = scenarioId,
                        ScenarioName = scenario.Name,
                        Impact = new { portfolioValue = -5.2, var = 0.08 },
                        Timestamp = DateTime.UtcNow
                    });
                }
            }

            return results;
        }

        public async Task<object> GenerateScenarioReportAsync(int portfolioId, List<int> scenarioIds)
        {
            return await Task.FromResult(new { portfolioId, scenarioIds, reportGenerated = true });
        }
    }
}