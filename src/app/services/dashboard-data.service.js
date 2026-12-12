(function() {
  'use strict';
  angular.module('creditCardApp').service('DashboardDataService', ['$http', '$q', 'CreditCard', function($http, $q, CreditCard) {
    var service = this;
    var mockData = {
      totalMonthlySpend: 45230.50,
      totalCreditLimit: 500000,
      totalAvailableCredit: 354769.50,
      totalOutstanding: 145230.50,
      cards: [
        {cardId: 'C001', cardNumber: '**** **** **** 1234', cardType: 'Visa Platinum', creditLimit: 200000, availableCredit: 154769.50, outstandingAmount: 45230.50, monthlySpend: 15230.50},
        {cardId: 'C002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard Gold', creditLimit: 150000, availableCredit: 100000, outstandingAmount: 50000, monthlySpend: 18000},
        {cardId: 'C003', cardNumber: '**** **** **** 9012', cardType: 'Visa Signature', creditLimit: 150000, availableCredit: 100000, outstandingAmount: 50000, monthlySpend: 12000}
      ]
    };
    service.getAggregatedKPIs = function() {
      var deferred = $q.defer();
      setTimeout(function() {
        try {
          var result = angular.copy(mockData);
          result.cards = result.cards.map(function(card) {
            return new CreditCard(card);
          });
          deferred.resolve(result);
        } catch (error) {
          deferred.reject(error);
        }
      }, 300);
      return deferred.promise;
    };
  }]);
})();