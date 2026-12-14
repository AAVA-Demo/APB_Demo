using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class AnalyticsController : ControllerBase
    {
        private readonly IAnalyticsService _service;

        public AnalyticsController(IAnalyticsService service)
        {
            _service = service;
        }

        [HttpPost("calculate")]
        public async Task<ActionResult<AnalyticsResult>> CalculateAnalytics([FromBody] AnalyticsRequest request)
        {
            var result = await _service.CalculateAnalyticsAsync(request);
            return Ok(result);
        }

        [HttpGet("scenarios")]
        public async Task<ActionResult<List<Scenario>>> GetScenarios()
        {
            var scenarios = await _service.GetScenariosAsync();
            return Ok(scenarios);
        }

        [HttpPost("scenario-analysis")]
        public async Task<ActionResult<List<ScenarioAnalysisResult>>> RunScenarioAnalysis([FromBody] ScenarioAnalysisRequest request)
        {
            var results = await _service.RunScenarioAnalysisAsync(request);
            return Ok(results);
        }

        [HttpPost("scenario-report")]
        public async Task<ActionResult<object>> GenerateScenarioReport([FromBody] dynamic request)
        {
            int portfolioId = request.portfolioId;
            List<int> scenarioIds = request.scenarioIds.ToObject<List<int>>();
            var report = await _service.GenerateScenarioReportAsync(portfolioId, scenarioIds);
            return Ok(report);
        }
    }
}