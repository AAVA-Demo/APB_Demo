using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using PortfolioManagementSystem.Models;
using PortfolioManagementSystem.Services;

namespace PortfolioManagementSystem.Controllers
{
    [Authorize]
    [ApiController]
    [Route("api/[controller]")]
    public class PortfoliosController : ControllerBase
    {
        private readonly IPortfolioService _service;

        public PortfoliosController(IPortfolioService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<List<Portfolio>>> GetPortfolios()
        {
            var portfolios = await _service.GetPortfoliosAsync();
            return Ok(portfolios);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Portfolio>> GetPortfolio(int id)
        {
            var portfolio = await _service.GetPortfolioAsync(id);
            return Ok(portfolio);
        }

        [HttpPost]
        public async Task<ActionResult<Portfolio>> CreatePortfolio([FromBody] Portfolio portfolio)
        {
            var created = await _service.CreatePortfolioAsync(portfolio);
            return CreatedAtAction(nameof(GetPortfolio), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult<Portfolio>> UpdatePortfolio(int id, [FromBody] Portfolio portfolio)
        {
            var updated = await _service.UpdatePortfolioAsync(id, portfolio);
            return Ok(updated);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePortfolio(int id)
        {
            await _service.DeletePortfolioAsync(id);
            return NoContent();
        }

        [HttpPost("optimize")]
        public async Task<ActionResult<OptimizationResult>> OptimizePortfolio([FromBody] OptimizationRequest request)
        {
            var result = await _service.OptimizePortfolioAsync(request);
            return Ok(result);
        }

        [HttpGet("{id}/optimization-history")]
        public async Task<ActionResult<List<OptimizationResult>>> GetOptimizationHistory(int id)
        {
            var history = await _service.GetOptimizationHistoryAsync(id);
            return Ok(history);
        }

        [HttpPost("optimization/{resultId}/reproduce")]
        public async Task<ActionResult<OptimizationResult>> ReproduceOptimization(int resultId)
        {
            var result = await _service.ReproduceOptimizationAsync(resultId);
            return Ok(result);
        }
    }
}