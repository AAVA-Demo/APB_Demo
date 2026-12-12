(function() {
  'use strict';
  angular.module('app.dashboard')
    .factory('KPIAggregationFactory', ['$http', 'API_ENDPOINTS', 'AuthService', function($http, API_ENDPOINTS, AuthService) {
      return {
        computeKPIs: function(cards) {
          const totalCreditLimit = cards.reduce((sum, card) => sum + (card.totalLimit || 0), 0);
          const availableCredit = cards.reduce((sum, card) => sum + (card.availableCredit || 0), 0);
          const outstandingAmount = cards.reduce((sum, card) => sum + (card.outstandingAmount || 0), 0);
          return $http.get(API_ENDPOINTS.MONTHLY_SUMMARY, {
            headers: { 'Authorization': 'Bearer ' + AuthService.getAuthToken() }
          })
          .then(function(response) {
            return {
              monthlySpend: response.data.monthlySpend || 0,
              totalCreditLimit: totalCreditLimit,
              availableCredit: availableCredit,
              outstandingAmount: outstandingAmount,
              lastUpdated: new Date()
            };
          })
          .catch(function(error) {
            console.error('Failed to fetch monthly summary:', error);
            return {
              monthlySpend: 0,
              totalCreditLimit: totalCreditLimit,
              availableCredit: availableCredit,
              outstandingAmount: outstandingAmount,
              lastUpdated: new Date()
            };
          });
        }
      };
    }]);
})();