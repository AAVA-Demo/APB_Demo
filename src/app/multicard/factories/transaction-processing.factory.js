(function() {
  'use strict';
  angular.module('app.multicard').factory('TransactionProcessingFactory', ['$q', function($q) {
    var factory = {};
    factory.fetchCardWiseSpend = function(cardIds) {
      var deferred = $q.defer();
      var spendData = {};
      angular.forEach(cardIds, function(cardId) {
        spendData[cardId] = {
          monthlySpend: [
            { month: '2024-01', amount: 7500 },
            { month: '2024-02', amount: 8200 },
            { month: '2024-03', amount: 8500 }
          ],
          categoryBreakdown: [
            { category: 'Food & Dining', amount: 2500 },
            { category: 'Fuel', amount: 1500 },
            { category: 'Shopping', amount: 3000 },
            { category: 'Travel', amount: 1500 }
          ],
          lastTransactionDate: new Date()
        };
      });
      setTimeout(function() {
        deferred.resolve(spendData);
      }, 300);
      return deferred.promise;
    };
    factory.getCardSpendAnalysis = function(cardId) {
      var deferred = $q.defer();
      var analysis = {
        cardId: cardId,
        monthlySpend: [
          { month: '2024-01', amount: 7500 },
          { month: '2024-02', amount: 8200 },
          { month: '2024-03', amount: 8500 }
        ],
        categoryBreakdown: [
          { category: 'Food & Dining', amount: 2500 },
          { category: 'Fuel', amount: 1500 },
          { category: 'Shopping', amount: 3000 },
          { category: 'Travel', amount: 1500 }
        ],
        lastTransactionDate: new Date()
      };
      setTimeout(function() {
        deferred.resolve(analysis);
      }, 300);
      return deferred.promise;
    };
    return factory;
  }]);
})();