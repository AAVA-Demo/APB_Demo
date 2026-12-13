(function() {
  'use strict';
  angular.module('creditCardModule').factory('transactionService', ['$http', '$q', function($http, $q) {
    return {
      getCardSpending: function(cardId) {
        return $http.get('https://api.creditcard.demo/api/cards/' + cardId + '/spending').then(function(response) {
          return response.data || {
            cardId: cardId,
            month: '2024-12',
            totalSpend: 8500,
            transactionCount: 24,
            categoryBreakdown: [
              {category: 'Food & Dining', amount: 3200},
              {category: 'Fuel', amount: 2100},
              {category: 'Shopping', amount: 2000},
              {category: 'Entertainment', amount: 1200}
            ]
          };
        }).catch(function() {
          return {cardId: cardId, totalSpend: 0, transactionCount: 0, categoryBreakdown: []};
        });
      }
    };
  }]);
})();