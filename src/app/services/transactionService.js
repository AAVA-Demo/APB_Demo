(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionService', ['$http', '$q', function($http, $q) {
    var self = this;
    var mockTransactions = {
      'card001': {
        cardId: 'card001',
        monthlySpend: 1850.50,
        categoryBreakdown: [
          { category: 'Food & Dining', amount: 650.25 },
          { category: 'Fuel', amount: 320.00 },
          { category: 'Shopping', amount: 480.25 },
          { category: 'Entertainment', amount: 200.00 },
          { category: 'Utilities', amount: 200.00 }
        ],
        transactionCount: 28
      },
      'card002': {
        cardId: 'card002',
        monthlySpend: 1200.00,
        categoryBreakdown: [
          { category: 'Travel', amount: 500.00 },
          { category: 'Shopping', amount: 350.00 },
          { category: 'Food & Dining', amount: 250.00 },
          { category: 'Healthcare', amount: 100.00 }
        ],
        transactionCount: 18
      },
      'card003': {
        cardId: 'card003',
        monthlySpend: 1200.25,
        categoryBreakdown: [
          { category: 'Education', amount: 600.00 },
          { category: 'Shopping', amount: 300.25 },
          { category: 'Entertainment', amount: 200.00 },
          { category: 'Miscellaneous', amount: 100.00 }
        ],
        transactionCount: 15
      }
    };
    self.getCardSpend = function(cardId) {
      var deferred = $q.defer();
      setTimeout(function() {
        var spend = mockTransactions[cardId];
        if (spend) {
          deferred.resolve(angular.copy(spend));
        } else {
          deferred.reject('No spend data for card');
        }
      }, 300);
      return deferred.promise;
    };
  }]);
  transactionService.$inject = ['$http', '$q'];
})();