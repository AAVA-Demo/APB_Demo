(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('TransactionService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getCardTransactions = function(cardId) {
        var mockTransactions = [
          { id: 't1', date: '2024-01-15', merchant: 'Amazon', amount: 2500, category: 'Shopping' },
          { id: 't2', date: '2024-01-18', merchant: 'Shell Gas', amount: 1200, category: 'Fuel' },
          { id: 't3', date: '2024-01-20', merchant: 'Restaurant XYZ', amount: 850, category: 'Food & Dining' }
        ];
        return $q.resolve(mockTransactions);
      };
    }]);
})();