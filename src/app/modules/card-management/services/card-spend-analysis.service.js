(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardSpendAnalysisService', ['$http', '$q', '$filter', 'API_CONFIG', function($http, $q, $filter, API_CONFIG) {
      var self = this;
      self.getCardSpendSummary = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId + '/spend-summary')
          .then(function(response) {
            return response.data || mockSpendSummary(cardId);
          })
          .catch(function() {
            return mockSpendSummary(cardId);
          });
      };
      function mockSpendSummary(cardId) {
        var summaries = {
          'c1': {cardId: 'c1', monthlySpend: 2500, yearlySpend: 28000, transactionCount: 45, topCategory: 'Food & Dining', lastUpdated: new Date()},
          'c2': {cardId: 'c2', monthlySpend: 5000, yearlySpend: 55000, transactionCount: 78, topCategory: 'Travel', lastUpdated: new Date()},
          'c3': {cardId: 'c3', monthlySpend: 8000, yearlySpend: 92000, transactionCount: 102, topCategory: 'Shopping', lastUpdated: new Date()},
          'c4': {cardId: 'c4', monthlySpend: 3000, yearlySpend: 34000, transactionCount: 56, topCategory: 'Fuel', lastUpdated: new Date()},
          'c5': {cardId: 'c5', monthlySpend: 1500, yearlySpend: 18000, transactionCount: 32, topCategory: 'Entertainment', lastUpdated: new Date()}
        };
        return summaries[cardId] || {cardId: cardId, monthlySpend: 0, yearlySpend: 0, transactionCount: 0, topCategory: 'N/A', lastUpdated: new Date()};
      }
    }]);
})();