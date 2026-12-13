(function() {
  'use strict';
  angular.module('creditCardApp').factory('MockDataService', ['$q', function($q) {
    var cards = [
      {id: 'c1', userId: 'u1', cardNumber: '****1234', cardHolderName: 'John Doe', issuer: 'Visa', cardType: 'Visa', creditLimit: 10000, currentBalance: 3500, availableCredit: 6500, outstandingAmount: 3500, expiryDate: '12/25', status: 'Active', monthlySpend: 1200},
      {id: 'c2', userId: 'u1', cardNumber: '****5678', cardHolderName: 'John Doe', issuer: 'MasterCard', cardType: 'MasterCard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, outstandingAmount: 5000, expiryDate: '06/26', status: 'Active', monthlySpend: 1800},
      {id: 'c3', userId: 'u1', cardNumber: '****9012', cardHolderName: 'John Doe', issuer: 'Amex', cardType: 'Amex', creditLimit: 20000, currentBalance: 2000, availableCredit: 18000, outstandingAmount: 2000, expiryDate: '03/27', status: 'Active', monthlySpend: 800}
    ];
    var transactions = [
      {id: 't1', cardId: 'c1', amount: 45.50, category: 'Food & Dining', date: new Date('2024-01-15'), description: 'Restaurant', merchantName: 'Olive Garden'},
      {id: 't2', cardId: 'c1', amount: 60.00, category: 'Fuel', date: new Date('2024-01-14'), description: 'Gas Station', merchantName: 'Shell'},
      {id: 't3', cardId: 'c2', amount: 150.00, category: 'Shopping', date: new Date('2024-01-13'), description: 'Clothing', merchantName: 'Macys'},
      {id: 't4', cardId: 'c2', amount: 300.00, category: 'Travel', date: new Date('2024-01-12'), description: 'Flight', merchantName: 'Delta'},
      {id: 't5', cardId: 'c3', amount: 50.00, category: 'Entertainment', date: new Date('2024-01-11'), description: 'Movie', merchantName: 'AMC'},
      {id: 't6', cardId: 'c1', amount: 100.00, category: 'Utilities', date: new Date('2024-01-10'), description: 'Electric Bill', merchantName: 'ConEd'},
      {id: 't7', cardId: 'c2', amount: 200.00, category: 'Healthcare', date: new Date('2024-01-09'), description: 'Doctor Visit', merchantName: 'HealthFirst'},
      {id: 't8', cardId: 'c3', amount: 500.00, category: 'Education', date: new Date('2024-01-08'), description: 'Course Fee', merchantName: 'Udemy'},
      {id: 't9', cardId: 'c1', amount: 75.00, category: 'Miscellaneous', date: new Date('2024-01-07'), description: 'Other', merchantName: 'Amazon'},
      {id: 't10', cardId: 'c2', amount: 120.00, category: 'Food & Dining', date: new Date('2023-12-20'), description: 'Restaurant', merchantName: 'Cheesecake Factory'},
      {id: 't11', cardId: 'c1', amount: 80.00, category: 'Fuel', date: new Date('2023-12-18'), description: 'Gas', merchantName: 'Exxon'},
      {id: 't12', cardId: 'c3', amount: 250.00, category: 'Shopping', date: new Date('2023-12-15'), description: 'Electronics', merchantName: 'Best Buy'},
      {id: 't13', cardId: 'c2', amount: 400.00, category: 'Travel', date: new Date('2023-11-25'), description: 'Hotel', merchantName: 'Marriott'},
      {id: 't14', cardId: 'c1', amount: 90.00, category: 'Entertainment', date: new Date('2023-11-20'), description: 'Concert', merchantName: 'LiveNation'}
    ];
    return {
      getCards: function() {
        return $q.resolve(angular.copy(cards));
      },
      getCardSummary: function() {
        return $q.resolve(angular.copy(cards));
      },
      getTransactions: function() {
        return $q.resolve(angular.copy(transactions));
      },
      getTransactionSummary: function() {
        var summary = cards.map(function(card) {
          var cardTxns = transactions.filter(function(t) { return t.cardId === card.id; });
          var monthlySpend = cardTxns.reduce(function(sum, t) { return sum + t.amount; }, 0);
          var lastTxn = cardTxns.length > 0 ? cardTxns[0].date : null;
          var topCat = cardTxns.length > 0 ? cardTxns[0].category : 'N/A';
          return {cardId: card.id, monthlySpend: monthlySpend, lastTransactionDate: lastTxn, topCategory: topCat};
        });
        return $q.resolve(summary);
      }
    };
  }]);
})();