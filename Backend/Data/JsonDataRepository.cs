using System.Text.Json;
using CreditCardDashboard.Models;

namespace CreditCardDashboard.Data
{
    public class JsonDataRepository : IDataRepository
    {
        private readonly string _cardsFilePath = "Backend/Data/cards.json";
        private readonly string _transactionsFilePath = "Backend/Data/transactions.json";
        private readonly JsonSerializerOptions _jsonOptions;

        public JsonDataRepository()
        {
            _jsonOptions = new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true,
                WriteIndented = true
            };

            EnsureDataFilesExist();
        }

        private void EnsureDataFilesExist()
        {
            var dataDir = Path.GetDirectoryName(_cardsFilePath);
            if (!string.IsNullOrEmpty(dataDir) && !Directory.Exists(dataDir))
            {
                Directory.CreateDirectory(dataDir);
            }

            if (!File.Exists(_cardsFilePath))
            {
                var defaultCards = GetDefaultCards();
                File.WriteAllText(_cardsFilePath, JsonSerializer.Serialize(defaultCards, _jsonOptions));
            }

            if (!File.Exists(_transactionsFilePath))
            {
                var defaultTransactions = GetDefaultTransactions();
                File.WriteAllText(_transactionsFilePath, JsonSerializer.Serialize(defaultTransactions, _jsonOptions));
            }
        }

        public async Task<IEnumerable<CreditCard>> GetCardsAsync()
        {
            var json = await File.ReadAllTextAsync(_cardsFilePath);
            return JsonSerializer.Deserialize<List<CreditCard>>(json, _jsonOptions) ?? new List<CreditCard>();
        }

        public async Task<IEnumerable<Transaction>> GetTransactionsAsync()
        {
            var json = await File.ReadAllTextAsync(_transactionsFilePath);
            return JsonSerializer.Deserialize<List<Transaction>>(json, _jsonOptions) ?? new List<Transaction>();
        }

        public async Task SaveCardsAsync(IEnumerable<CreditCard> cards)
        {
            var json = JsonSerializer.Serialize(cards, _jsonOptions);
            await File.WriteAllTextAsync(_cardsFilePath, json);
        }

        public async Task SaveTransactionsAsync(IEnumerable<Transaction> transactions)
        {
            var json = JsonSerializer.Serialize(transactions, _jsonOptions);
            await File.WriteAllTextAsync(_transactionsFilePath, json);
        }

        private List<CreditCard> GetDefaultCards()
        {
            return new List<CreditCard>
            {
                new CreditCard
                {
                    Id = 1,
                    Name = "Platinum Rewards",
                    Type = "Visa Platinum",
                    LastFourDigits = "4532",
                    CreditLimit = 15000,
                    AvailableCredit = 8500,
                    OutstandingAmount = 6500,
                    Gradient = "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
                },
                new CreditCard
                {
                    Id = 2,
                    Name = "Gold Cashback",
                    Type = "Mastercard Gold",
                    LastFourDigits = "8765",
                    CreditLimit = 10000,
                    AvailableCredit = 6200,
                    OutstandingAmount = 3800,
                    Gradient = "linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)"
                },
                new CreditCard
                {
                    Id = 3,
                    Name = "Travel Elite",
                    Type = "Amex Platinum",
                    LastFourDigits = "2109",
                    CreditLimit = 20000,
                    AvailableCredit = 14300,
                    OutstandingAmount = 5700,
                    Gradient = "linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)"
                }
            };
        }

        private List<Transaction> GetDefaultTransactions()
        {
            var transactions = new List<Transaction>();
            var random = new Random();
            var categories = new[] { "Food & Dining", "Fuel", "Shopping", "Travel", "Entertainment", "Utilities", "Healthcare", "Education", "Miscellaneous" };
            var cardIds = new[] { 1, 2, 3 };

            int transactionId = 1;
            for (int month = 0; month < 6; month++)
            {
                var date = DateTime.Now.AddMonths(-month);
                for (int i = 0; i < 15; i++)
                {
                    transactions.Add(new Transaction
                    {
                        Id = transactionId++,
                        CardId = cardIds[random.Next(cardIds.Length)],
                        Date = date.AddDays(-random.Next(0, 28)),
                        Amount = random.Next(20, 500),
                        Category = categories[random.Next(categories.Length)],
                        Description = $"Transaction {transactionId}"
                    });
                }
            }

            return transactions;
        }
    }
}