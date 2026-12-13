(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$resource', function($resource) {
    return $resource('/api/users/:userId/kpis', {}, {
      getAggregatedMetrics: {
        method: 'GET',
        isArray: false,
        interceptor: {
          response: function(response) {
            return response.data || {
              userId: 'user123',
              monthlySpend: 4250.50,
              totalCreditLimit: 50000,
              availableCredit: 32500,
              outstandingAmount: 17500,
              lastUpdated: new Date(),
              cardCount: 3
            };
          }
        }
      }
    });
  }]);
})();