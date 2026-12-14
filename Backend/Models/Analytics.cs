namespace PortfolioManagementSystem.Models
{
    public class AnalyticsRequest
    {
        public int PortfolioId { get; set; }
        public List<string> Metrics { get; set; } = new();
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
    }

    public class AnalyticsResult
    {
        public int PortfolioId { get; set; }
        public DateTime Timestamp { get; set; }
        public RiskMetrics Risk { get; set; } = new();
        public PerformanceMetrics Performance { get; set; } = new();
        public ExposureMetrics Exposures { get; set; } = new();
    }

    public class RiskMetrics
    {
        public double Volatility { get; set; }
        public double Var { get; set; }
        public double Cvar { get; set; }
        public double SharpeRatio { get; set; }
    }

    public class PerformanceMetrics
    {
        public double Returns { get; set; }
        public double CumulativeReturns { get; set; }
        public double Alpha { get; set; }
        public double Beta { get; set; }
    }

    public class ExposureMetrics
    {
        public Dictionary<string, double> SectorExposure { get; set; } = new();
        public Dictionary<string, double> GeographicExposure { get; set; } = new();
        public Dictionary<string, double> AssetClassExposure { get; set; } = new();
    }

    public class Scenario
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public object? Parameters { get; set; }
    }

    public class ScenarioAnalysisRequest
    {
        public int PortfolioId { get; set; }
        public List<int> ScenarioIds { get; set; } = new();
    }

    public class ScenarioAnalysisResult
    {
        public int PortfolioId { get; set; }
        public int ScenarioId { get; set; }
        public string ScenarioName { get; set; } = string.Empty;
        public object? Impact { get; set; }
        public DateTime Timestamp { get; set; }
    }
}