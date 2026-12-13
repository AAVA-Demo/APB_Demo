(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      var apiBase = 'https://api.creditcard.mock/v1';
      
      self.getKPIs = function(userId) {
        var deferred = $q.defer();
        var mockData = {
          userId: userId || AuthService.getUserId(),
          monthlySpend: 4250.75,
          totalCreditLimit: 50000,
          availableCredit: 35749.25,
          outstandingAmount: 14250.75,
          creditUtilization: 28.5,
          lastUpdated: new Date().toISOString()
        };
        setTimeout(function() {
          deferred.resolve(mockData);
        }, 500);
        return deferred.promise;
      };
      
      self.getCreditCardSummaries = function(userId) {
        var deferred = $q.defer();
        var mockCards = [
          {cardId: 'card1', cardType: 'Visa', currentBalance: 5200, creditLimit: 20000, availableCredit: 14800},
          {cardId: 'card2', cardType: 'MasterCard', currentBalance: 9050.75, creditLimit: 30000, availableCredit: 20949.25}
        ];
        setTimeout(function() {
          deferred.resolve(mockCards);
        }, 300);
        return deferred.promise;
      };
    }]);
})();