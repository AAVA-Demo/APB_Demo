(function() {
  'use strict';
  angular.module('cardManagementModule').service('SpendAnalysisService', ['$http', '$q', 'CardSpend', function($http, $q, CardSpend) {
    var self = this;
    var mockTransactions = {
      card1: [
        { amount: 1200, category: 'Food & Dining', date: '2024-12-15' },
        { amount: 800, category: 'Fuel', date: '2024-12-10' },
        { amount: 450, category: 'Entertainment', date: '2024-12-05' },
        { amount: 950, category: 'Food & Dining', date: '2024-11-15' },
        { amount: 350, category: 'Miscellaneous', date: '2024-10-05' },
        { amount: 4500, category: 'Shopping', date: '2024-08-25' }
      ],
      card2: [
        { amount: 2500, category: 'Shopping', date: '2024-12-08' },
        { amount: 600, category: 'Utilities', date: '2024-11-20' },
        { amount: 2200, category: 'Education', date: '2024-10-10' },
        { amount: 1800, category: 'Food & Dining', date: '2024-09-20' },
        { amount: 1500, category: 'Travel', date: '2024-08-10' }
      ],
      card3: [
        { amount: 3500, category: 'Travel', date: '2024-11-28' },
        { amount: 1200, category: 'Healthcare', date: '2024-10-25' },
        { amount: 700, category: 'Fuel', date: '2024-09-15' },
        { amount: 300, category: 'Entertainment', date: '2024-07-20' }
      ]
    };
    self.analyzeCardSpend = function(cardId, timePeriod) {
      var deferred = $q.defer();
      setTimeout(function() {
        var transactions = mockTransactions[cardId] || [];
        var monthsMap = { monthly: 1, quarterly: 3, yearly: 12 };
        var months = monthsMap[timePeriod] || 1;
        var cutoffDate = new Date();
        cutoffDate.setMonth(cutoffDate.getMonth() - months);
        var filtered = transactions.filter(function(t) {
          return new Date(t.date) >= cutoffDate;
        });
        var totalSpend = filtered.reduce(function(sum, t) { return sum + t.amount; }, 0);
        var categoryBreakdown = filtered.reduce(function(acc, t) {
          acc[t.category] = (acc[t.category] || 0) + t.amount;
          return acc;
        }, {});
        var cardSpend = new CardSpend({
          cardId: cardId,
          cardNumber: '**** ' + cardId.substr(-4),
          timePeriod: timePeriod,
          totalSpend: totalSpend,
          categoryBreakdown: categoryBreakdown,
          transactionCount: filtered.length
        });
        deferred.resolve(cardSpend);
      }, 400);
      return deferred.promise;
    };
  }]);
})();