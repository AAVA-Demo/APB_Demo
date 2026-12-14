using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class AuditController : ControllerBase
    {
        private readonly IAuditService _service;

        public AuditController(IAuditService service)
        {
            _service = service;
        }

        [HttpGet("logs")]
        public async Task<ActionResult<List<AuditLog>>> GetAuditLogs([FromQuery] AuditFilter? filter)
        {
            var logs = await _service.GetAuditLogsAsync(filter);
            return Ok(logs);
        }

        [HttpGet("logs/{id}")]
        public async Task<ActionResult<AuditLog>> GetAuditLog(int id)
        {
            var log = await _service.GetAuditLogAsync(id);
            return Ok(log);
        }

        [HttpPost("export")]
        public async Task<IActionResult> ExportAuditLogs([FromBody] AuditFilter? filter)
        {
            var csvData = await _service.ExportAuditLogsAsync(filter);
            return File(csvData, "text/csv", $"audit-logs-{DateTime.Now:yyyyMMddHHmmss}.csv");
        }
    }
}