using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IAnalyticsService
    {
        Task<AnalyticsResult> CalculateAnalyticsAsync(AnalyticsRequest request);
        Task<List<Scenario>> GetScenariosAsync();
        Task<List<ScenarioAnalysisResult>> RunScenarioAnalysisAsync(ScenarioAnalysisRequest request);
        Task<object> GenerateScenarioReportAsync(int portfolioId, List<int> scenarioIds);
    }
}