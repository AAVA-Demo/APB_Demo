using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class ReportsController : ControllerBase
    {
        private readonly IReportService _service;

        public ReportsController(IReportService service)
        {
            _service = service;
        }

        [HttpGet("templates")]
        public async Task<ActionResult<List<ReportTemplate>>> GetTemplates()
        {
            var templates = await _service.GetTemplatesAsync();
            return Ok(templates);
        }

        [HttpPost("generate")]
        public async Task<ActionResult<Report>> GenerateReport([FromBody] dynamic request)
        {
            int templateId = request.templateId;
            var parameters = request.parameters;
            var report = await _service.GenerateReportAsync(templateId, parameters);
            return Ok(report);
        }

        [HttpGet]
        public async Task<ActionResult<List<Report>>> GetReports()
        {
            var reports = await _service.GetReportsAsync();
            return Ok(reports);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Report>> GetReport(int id)
        {
            var report = await _service.GetReportAsync(id);
            return Ok(report);
        }

        [HttpPost("export")]
        public async Task<IActionResult> ExportReport([FromBody] ExportRequest request)
        {
            await _service.ExportReportAsync(request);
            return Ok();
        }

        [HttpGet("consolidated")]
        public async Task<ActionResult<object>> GetConsolidatedView()
        {
            var view = await _service.GetConsolidatedViewAsync();
            return Ok(view);
        }
    }
}