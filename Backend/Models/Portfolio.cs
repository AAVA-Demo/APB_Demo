namespace PortfolioManagementSystem.Models
{
    public class Portfolio
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Objective { get; set; } = string.Empty;
        public DateTime CreatedDate { get; set; }
        public DateTime LastModifiedDate { get; set; }
        public string Status { get; set; } = string.Empty;
        public List<Allocation> Allocations { get; set; } = new();
        public List<Constraint> Constraints { get; set; } = new();
    }

    public class Allocation
    {
        public int InstrumentId { get; set; }
        public string InstrumentName { get; set; } = string.Empty;
        public double Weight { get; set; }
        public int Quantity { get; set; }
    }

    public class Constraint
    {
        public string Type { get; set; } = string.Empty;
        public string Parameter { get; set; } = string.Empty;
        public double Value { get; set; }
        public string Operator { get; set; } = string.Empty;
    }

    public class OptimizationRequest
    {
        public int PortfolioId { get; set; }
        public string Algorithm { get; set; } = string.Empty;
        public List<Constraint> Constraints { get; set; } = new();
        public string Objective { get; set; } = string.Empty;
    }

    public class OptimizationResult
    {
        public int Id { get; set; }
        public int PortfolioId { get; set; }
        public string Algorithm { get; set; } = string.Empty;
        public DateTime Timestamp { get; set; }
        public List<Allocation> OptimizedAllocations { get; set; } = new();
        public object? Metrics { get; set; }
        public bool Reproducible { get; set; }
    }
}