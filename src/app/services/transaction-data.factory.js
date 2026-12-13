(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    var mockTransactions = [];
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    var merchants = ['Walmart', 'Amazon', 'Shell Gas', 'Starbucks', 'Netflix', 'Uber', 'Target', 'CVS Pharmacy', 'Best Buy', 'Whole Foods'];
    var cardIds = ['card1', 'card2', 'card3'];
    var cardNumbers = { card1: '**** 1234', card2: '**** 5678', card3: '**** 9012' };
    for (var i = 0; i < 200; i++) {
      var date = new Date();
      date.setDate(date.getDate() - Math.floor(Math.random() * 365));
      var cardId = cardIds[Math.floor(Math.random() * cardIds.length)];
      mockTransactions.push({
        transactionId: 'txn' + (i + 1),
        cardId: cardId,
        cardNumber: cardNumbers[cardId],
        amount: Math.floor(Math.random() * 500) + 10,
        currency: 'USD',
        transactionDate: date,
        merchantName: merchants[Math.floor(Math.random() * merchants.length)],
        category: categories[Math.floor(Math.random() * categories.length)],
        status: 'Completed',
        description: 'Purchase'
      });
    }
    return {
      getTransactions: function(cardIds, pageNumber, pageSize, filters) {
        var filtered = mockTransactions;
        if (filters) {
          if (filters.cardIds && filters.cardIds.length > 0) {
            filtered = filtered.filter(function(t) { return filters.cardIds.indexOf(t.cardId) !== -1; });
          }
          if (filters.dateFrom) {
            filtered = filtered.filter(function(t) { return new Date(t.transactionDate) >= new Date(filters.dateFrom); });
          }
          if (filters.dateTo) {
            filtered = filtered.filter(function(t) { return new Date(t.transactionDate) <= new Date(filters.dateTo); });
          }
          if (filters.searchTerm) {
            var term = filters.searchTerm.toLowerCase();
            filtered = filtered.filter(function(t) { return t.merchantName.toLowerCase().indexOf(term) !== -1 || t.description.toLowerCase().indexOf(term) !== -1; });
          }
          if (filters.category) {
            filtered = filtered.filter(function(t) { return t.category === filters.category; });
          }
        }
        var start = (pageNumber - 1) * pageSize;
        var paged = filtered.slice(start, start + pageSize);
        return $q.resolve({
          transactions: paged,
          totalCount: filtered.length,
          pageNumber: pageNumber,
          pageSize: pageSize,
          totalPages: Math.ceil(filtered.length / pageSize)
        });
      }
    };
  }]);
})();