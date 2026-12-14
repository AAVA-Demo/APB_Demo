namespace PortfolioManagementSystem.Models
{
    public class DataSource
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty;
        public string ConnectionString { get; set; } = string.Empty;
        public bool IsActive { get; set; }
        public DateTime? LastIngestionDate { get; set; }
    }

    public class IngestionPipeline
    {
        public int Id { get; set; }
        public int SourceId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Schedule { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public List<string> ValidationRules { get; set; } = new();
        public List<string> TransformationRules { get; set; } = new();
    }

    public class IngestionResult
    {
        public int PipelineId { get; set; }
        public int RecordsProcessed { get; set; }
        public int RecordsValid { get; set; }
        public int RecordsInvalid { get; set; }
        public List<string> Errors { get; set; } = new();
        public DateTime Timestamp { get; set; }
    }
}