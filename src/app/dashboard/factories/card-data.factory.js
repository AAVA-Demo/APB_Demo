(function() {
  'use strict';
  angular.module('dashboardModule').factory('CardDataFactory', ['ApiGatewayFactory', function(ApiGatewayFactory) {
    return {
      fetchCardSummaries: function() {
        return ApiGatewayFactory.get('/api/cards/summary').catch(function() {
          return {
            data: [
              {cardId: 'c1', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000},
              {cardId: 'c2', creditLimit: 100000, availableCredit: 80000, outstandingBalance: 20000},
              {cardId: 'c3', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000}
            ]
          };
        });
      }
    };
  }]);
})();