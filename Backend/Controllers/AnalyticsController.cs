using Microsoft.AspNetCore.Mvc;
using CreditCardDashboard.Services;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnalyticsController : ControllerBase
    {
        private readonly IAnalyticsService _analyticsService;
        private readonly ILogger<AnalyticsController> _logger;

        public AnalyticsController(IAnalyticsService analyticsService, ILogger<AnalyticsController> logger)
        {
            _analyticsService = analyticsService;
            _logger = logger;
        }

        [HttpGet("monthly-trends")]
        public async Task<ActionResult<IEnumerable<MonthlyTrend>>> GetMonthlyTrends()
        {
            try
            {
                var trends = await _analyticsService.GetMonthlyTrendsAsync();
                return Ok(trends);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving monthly trends");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("category-spends")]
        public async Task<ActionResult<IEnumerable<CategorySpend>>> GetCategorySpends()
        {
            try
            {
                var categorySpends = await _analyticsService.GetCategorySpendsAsync();
                return Ok(categorySpends);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving category spends");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("card-spends")]
        public async Task<ActionResult<IEnumerable<CardSpend>>> GetCardSpends()
        {
            try
            {
                var cardSpends = await _analyticsService.GetCardSpendsAsync();
                return Ok(cardSpends);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving card spends");
                return StatusCode(500, "Internal server error");
            }
        }
    }
}