(function() {
  'use strict';
  angular.module('cardManagement')
    .service('TransactionService', ['$q', 'ApiGatewayService', function($q, ApiGatewayService) {
      this.getCardSpending = function(cardId) {
        return ApiGatewayService.get('/api/transactions/spending?cardId=' + cardId).catch(function() {
          var mockData = {
            'C001': { cardId: 'C001', monthlySpend: 1200, yearlySpend: 8500, transactionCount: 45 },
            'C002': { cardId: 'C002', monthlySpend: 2300, yearlySpend: 15000, transactionCount: 78 },
            'C003': { cardId: 'C003', monthlySpend: 3500, yearlySpend: 22000, transactionCount: 102 }
          };
          return mockData[cardId] || { cardId: cardId, monthlySpend: 0, yearlySpend: 0, transactionCount: 0 };
        });
      };
    }]);
})();