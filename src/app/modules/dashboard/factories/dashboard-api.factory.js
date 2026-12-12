(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('DashboardApiFactory', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.dashboard, {}, {
        getKPIs: {
          method: 'GET',
          isArray: false,
          timeout: API_CONFIG.timeout,
          interceptor: {
            response: function(response) {
              return response.data || {
                userId: 'user-001',
                monthlySpend: 15420.50,
                totalCreditLimit: 500000,
                availableCredit: 384579.50,
                outstandingAmount: 115420.50,
                lastUpdated: new Date().toISOString(),
                cardCount: 3
              };
            },
            responseError: function(response) {
              return {
                userId: 'user-001',
                monthlySpend: 15420.50,
                totalCreditLimit: 500000,
                availableCredit: 384579.50,
                outstandingAmount: 115420.50,
                lastUpdated: new Date().toISOString(),
                cardCount: 3
              };
            }
          }
        }
      });
    }]);
})();