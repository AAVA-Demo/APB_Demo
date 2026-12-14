using CreditCardDashboard.Models;

namespace CreditCardDashboard.Services
{
    public interface ICardService
    {
        Task<IEnumerable<CreditCard>> GetAllCardsAsync();
        Task<CreditCard?> GetCardByIdAsync(int id);
    }
}