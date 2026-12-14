using Microsoft.AspNetCore.Mvc;
using CreditCardDashboard.Services;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DashboardController : ControllerBase
    {
        private readonly IDashboardService _dashboardService;
        private readonly ILogger<DashboardController> _logger;

        public DashboardController(IDashboardService dashboardService, ILogger<DashboardController> logger)
        {
            _dashboardService = dashboardService;
            _logger = logger;
        }

        [HttpGet("kpi")]
        public async Task<ActionResult<KpiData>> GetKpiData()
        {
            try
            {
                var kpiData = await _dashboardService.GetKpiDataAsync();
                return Ok(kpiData);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving KPI data");
                return StatusCode(500, "Internal server error");
            }
        }
    }
}