namespace PortfolioManagementSystem.Models
{
    public class ReportTemplate
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public string Category { get; set; } = string.Empty;
        public string RequiredRole { get; set; } = string.Empty;
        public List<ReportParameter> Parameters { get; set; } = new();
    }

    public class ReportParameter
    {
        public string Name { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty;
        public bool Required { get; set; }
        public object? DefaultValue { get; set; }
    }

    public class Report
    {
        public int Id { get; set; }
        public int TemplateId { get; set; }
        public string Name { get; set; } = string.Empty;
        public DateTime GeneratedDate { get; set; }
        public string GeneratedBy { get; set; } = string.Empty;
        public string Status { get; set; } = string.Empty;
        public object? Data { get; set; }
    }

    public class ExportRequest
    {
        public int ReportId { get; set; }
        public string Format { get; set; } = string.Empty;
        public string Destination { get; set; } = string.Empty;
    }
}