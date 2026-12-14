using CreditCardDashboard.Models;

namespace CreditCardDashboard.Data
{
    public interface IDataRepository
    {
        Task<IEnumerable<CreditCard>> GetCardsAsync();
        Task<IEnumerable<Transaction>> GetTransactionsAsync();
        Task SaveCardsAsync(IEnumerable<CreditCard> cards);
        Task SaveTransactionsAsync(IEnumerable<Transaction> transactions);
    }
}