using CreditCardDashboard.Data;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Services
{
    public class CardService : ICardService
    {
        private readonly IDataRepository _dataRepository;

        public CardService(IDataRepository dataRepository)
        {
            _dataRepository = dataRepository;
        }

        public async Task<IEnumerable<CreditCard>> GetAllCardsAsync()
        {
            return await _dataRepository.GetCardsAsync();
        }

        public async Task<CreditCard?> GetCardByIdAsync(int id)
        {
            var cards = await _dataRepository.GetCardsAsync();
            return cards.FirstOrDefault(c => c.Id == id);
        }
    }
}