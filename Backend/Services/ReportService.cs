using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class ReportService : IReportService
    {
        private readonly JsonDataRepository _repository;

        public ReportService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<ReportTemplate>> GetTemplatesAsync()
        {
            return await _repository.ReadAsync<ReportTemplate>("report-templates.json");
        }

        public async Task<Report> GenerateReportAsync(int templateId, object parameters)
        {
            var reports = await GetReportsAsync();
            var report = new Report
            {
                Id = reports.Any() ? reports.Max(r => r.Id) + 1 : 1,
                TemplateId = templateId,
                Name = $"Report {DateTime.UtcNow:yyyyMMdd-HHmmss}",
                GeneratedDate = DateTime.UtcNow,
                GeneratedBy = "System",
                Status = "Completed",
                Data = new { sampleData = "Report data here" }
            };
            reports.Add(report);
            await _repository.WriteAsync("reports.json", reports);
            return report;
        }

        public async Task<List<Report>> GetReportsAsync()
        {
            return await _repository.ReadAsync<Report>("reports.json");
        }

        public async Task<Report> GetReportAsync(int id)
        {
            var reports = await GetReportsAsync();
            return reports.FirstOrDefault(r => r.Id == id)!;
        }

        public async Task ExportReportAsync(ExportRequest request)
        {
            // Export logic here
            await Task.CompletedTask;
        }

        public async Task<object> GetConsolidatedViewAsync()
        {
            return await Task.FromResult(new
            {
                totalAUM = 1500000000,
                totalPortfolios = 25,
                avgReturn = 8.5,
                riskScore = 6.2
            });
        }
    }
}