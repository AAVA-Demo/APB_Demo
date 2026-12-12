(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardDataService', ['$q', 'ApiGatewayService', 'CacheService', function($q, ApiGatewayService, CacheService) {
      this.fetchAllCards = function() {
        var cached = CacheService.get('allCards');
        if (cached) {
          return $q.resolve(cached);
        }
        return ApiGatewayService.get('/api/creditcards').then(function(data) {
          CacheService.put('allCards', data, 300000);
          return data;
        }).catch(function() {
          return [
            { cardId: 'C001', cardNumber: '**** 1234', cardType: 'Visa', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, monthlySpend: 1200, lastUpdated: new Date() },
            { cardId: 'C002', cardNumber: '**** 5678', cardType: 'Mastercard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, monthlySpend: 2300, lastUpdated: new Date() },
            { cardId: 'C003', cardNumber: '**** 9012', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, monthlySpend: 3500, lastUpdated: new Date() }
          ];
        });
      };
    }]);
})();