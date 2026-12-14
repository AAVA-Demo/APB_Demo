using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public interface IAuditService
    {
        Task<List<AuditLog>> GetAuditLogsAsync(AuditFilter? filter);
        Task<AuditLog> GetAuditLogAsync(int id);
        Task<byte[]> ExportAuditLogsAsync(AuditFilter? filter);
        Task LogActionAsync(AuditLog log);
    }
}