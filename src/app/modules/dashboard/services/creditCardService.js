(function() {
  'use strict';
  angular.module('dashboardModule').factory('creditCardService', ['apiGatewayService', '$q', function(apiGatewayService, $q) {
    var cache = {};
    var cacheTTL = 30000;
    return {
      getPortfolioData: function() {
        var now = Date.now();
        if (cache.portfolio && (now - cache.portfolioTime < cacheTTL)) {
          return $q.resolve(cache.portfolio);
        }
        return apiGatewayService.get('/api/portfolio').then(function(data) {
          cache.portfolio = data || {
            userId: 'user123',
            cards: [
              {cardId: 'c1', cardNumber: '**** **** **** 1234', cardType: 'Visa', cardHolderName: 'John Doe', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, status: 'Active', expiryDate: '12/25', monthlySpend: 8500},
              {cardId: 'c2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', creditLimit: 30000, availableCredit: 20000, outstandingBalance: 10000, status: 'Active', expiryDate: '06/26', monthlySpend: 5200}
            ],
            aggregatedKPIs: {
              monthlySpend: 13700,
              totalCreditLimit: 80000,
              availableCredit: 55000,
              outstandingAmount: 25000,
              lastUpdated: new Date()
            },
            utilizationRate: 31.25
          };
          cache.portfolioTime = now;
          return cache.portfolio;
        });
      }
    };
  }]);
})();