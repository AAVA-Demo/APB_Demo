(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionFactory', ['$q', function($q) {
      var factory = {};
      var mockTransactions = {
        'C001': [
          {transactionId: 'T001', cardId: 'C001', amount: 150, category: 'Food & Dining', date: new Date('2024-01-15'), merchantName: 'Restaurant A'},
          {transactionId: 'T002', cardId: 'C001', amount: 80, category: 'Fuel', date: new Date('2024-01-18'), merchantName: 'Gas Station'},
          {transactionId: 'T003', cardId: 'C001', amount: 200, category: 'Shopping', date: new Date('2024-01-20'), merchantName: 'Store B'}
        ],
        'C002': [
          {transactionId: 'T004', cardId: 'C002', amount: 300, category: 'Travel', date: new Date('2024-01-10'), merchantName: 'Airline'},
          {transactionId: 'T005', cardId: 'C002', amount: 50, category: 'Entertainment', date: new Date('2024-01-22'), merchantName: 'Cinema'}
        ],
        'C003': [
          {transactionId: 'T006', cardId: 'C003', amount: 120, category: 'Utilities', date: new Date('2024-01-05'), merchantName: 'Electric Co'},
          {transactionId: 'T007', cardId: 'C003', amount: 90, category: 'Healthcare', date: new Date('2024-01-12'), merchantName: 'Pharmacy'}
        ]
      };
      factory.getCardSpend = function(cardId) {
        var deferred = $q.defer();
        setTimeout(function() {
          var transactions = mockTransactions[cardId] || [];
          var monthlySpend = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          var categoryBreakdown = {};
          transactions.forEach(function(t) {
            categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + t.amount;
          });
          deferred.resolve({
            cardId: cardId,
            monthlySpend: monthlySpend,
            categoryBreakdown: Object.keys(categoryBreakdown).map(function(cat) {
              return {category: cat, amount: categoryBreakdown[cat]};
            }),
            transactionCount: transactions.length
          });
        }, 300);
        return deferred.promise;
      };
      return factory;
    }]);
})();