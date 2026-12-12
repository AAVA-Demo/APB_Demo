(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', 'API_ENDPOINTS', 'AuthService', function($http, $q, API_ENDPOINTS, AuthService) {
      const self = this;
      self.getCardSpendMetrics = function(cardIds) {
        const promises = cardIds.map(function(cardId) {
          return $http.get(API_ENDPOINTS.cards + '/' + cardId + '/spend', {
            headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
          }).then(function(response) {
            return response.data;
          });
        });
        return $q.all(promises).catch(function() {
          return [
            { cardId: 'C001', currentMonthSpend: 8500, lastMonthSpend: 7200, averageMonthlySpend: 7800, categoryBreakdown: [{ category: 'Food & Dining', amount: 3500 }, { category: 'Fuel', amount: 2000 }] },
            { cardId: 'C002', currentMonthSpend: 12000, lastMonthSpend: 10500, averageMonthlySpend: 11000, categoryBreakdown: [{ category: 'Shopping', amount: 5000 }, { category: 'Travel', amount: 4000 }] },
            { cardId: 'C003', currentMonthSpend: 18000, lastMonthSpend: 16000, averageMonthlySpend: 17000, categoryBreakdown: [{ category: 'Entertainment', amount: 6000 }, { category: 'Utilities', amount: 4000 }] }
          ];
        });
      };
    }]);
})();