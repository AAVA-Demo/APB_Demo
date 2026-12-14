using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IReportService
    {
        Task<List<ReportTemplate>> GetTemplatesAsync();
        Task<Report> GenerateReportAsync(int templateId, object parameters);
        Task<List<Report>> GetReportsAsync();
        Task<Report> GetReportAsync(int id);
        Task ExportReportAsync(ExportRequest request);
        Task<object> GetConsolidatedViewAsync();
    }
}