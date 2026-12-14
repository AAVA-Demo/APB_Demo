using System.Text;
using PortfolioManagementSystem.Data;
using PortfolioManagementSystem.Models;

namespace PortfolioManagementSystem.Services
{
    public class AuditService : IAuditService
    {
        private readonly JsonDataRepository _repository;

        public AuditService(JsonDataRepository repository)
        {
            _repository = repository;
        }

        public async Task<List<AuditLog>> GetAuditLogsAsync(AuditFilter? filter)
        {
            var logs = await _repository.ReadAsync<AuditLog>("audit-logs.json");
            
            if (filter != null)
            {
                if (filter.StartDate.HasValue)
                    logs = logs.Where(l => l.Timestamp >= filter.StartDate.Value).ToList();
                if (filter.EndDate.HasValue)
                    logs = logs.Where(l => l.Timestamp <= filter.EndDate.Value).ToList();
                if (filter.UserId.HasValue)
                    logs = logs.Where(l => l.UserId == filter.UserId.Value).ToList();
                if (!string.IsNullOrEmpty(filter.Action))
                    logs = logs.Where(l => l.Action == filter.Action).ToList();
                if (!string.IsNullOrEmpty(filter.ResourceType))
                    logs = logs.Where(l => l.ResourceType == filter.ResourceType).ToList();
            }

            return logs;
        }

        public async Task<AuditLog> GetAuditLogAsync(int id)
        {
            var logs = await _repository.ReadAsync<AuditLog>("audit-logs.json");
            return logs.FirstOrDefault(l => l.Id == id)!;
        }

        public async Task<byte[]> ExportAuditLogsAsync(AuditFilter? filter)
        {
            var logs = await GetAuditLogsAsync(filter);
            var csv = new StringBuilder();
            csv.AppendLine("Id,Timestamp,UserId,Username,Action,ResourceType,ResourceId,Details,IpAddress");
            
            foreach (var log in logs)
            {
                csv.AppendLine($"{log.Id},{log.Timestamp},{log.UserId},{log.Username},{log.Action},{log.ResourceType},{log.ResourceId},{log.Details},{log.IpAddress}");
            }

            return Encoding.UTF8.GetBytes(csv.ToString());
        }

        public async Task LogActionAsync(AuditLog log)
        {
            var logs = await _repository.ReadAsync<AuditLog>("audit-logs.json");
            log.Id = logs.Any() ? logs.Max(l => l.Id) + 1 : 1;
            log.Timestamp = DateTime.UtcNow;
            logs.Add(log);
            await _repository.WriteAsync("audit-logs.json", logs);
        }
    }
}