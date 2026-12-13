(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardSpendAnalysisService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/cards';
      this.getCardSpendAnalysis = function(cardId) {
        return $http.get(API_BASE + '/' + cardId + '/spend-analysis')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockAnalysis = {
              cardId: cardId,
              monthlySpend: 15000,
              yearlySpend: 180000,
              categoryBreakdown: [
                {category: 'Food & Dining', amount: 5000},
                {category: 'Shopping', amount: 7000},
                {category: 'Fuel', amount: 3000}
              ],
              utilizationPercentage: 30,
              lastTransactionDate: new Date()
            };
            return $q.resolve(mockAnalysis);
          });
      };
    }]);
})();