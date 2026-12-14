using Microsoft.AspNetCore.Mvc;
using CreditCardDashboard.Services;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CardsController : ControllerBase
    {
        private readonly ICardService _cardService;
        private readonly ILogger<CardsController> _logger;

        public CardsController(ICardService cardService, ILogger<CardsController> logger)
        {
            _cardService = cardService;
            _logger = logger;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<CreditCard>>> GetAllCards()
        {
            try
            {
                var cards = await _cardService.GetAllCardsAsync();
                return Ok(cards);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving cards");
                return StatusCode(500, "Internal server error");
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<CreditCard>> GetCardById(int id)
        {
            try
            {
                var card = await _cardService.GetCardByIdAsync(id);
                if (card == null)
                {
                    return NotFound($"Card with ID {id} not found");
                }
                return Ok(card);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error retrieving card {CardId}", id);
                return StatusCode(500, "Internal server error");
            }
        }
    }
}