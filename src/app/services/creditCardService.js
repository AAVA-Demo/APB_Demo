(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api/cards';
    this.getCardSummaries = function() {
      return $http.get(API_BASE + '/summary', {cache: true}).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getMockCardSummaries = function() {
      const mockData = [
        {cardId: 'C001', balance: 2500, creditLimit: 10000, availableCredit: 7500, currentMonthSpend: 1200},
        {cardId: 'C002', balance: 1800, creditLimit: 15000, availableCredit: 13200, currentMonthSpend: 800},
        {cardId: 'C003', balance: 3200, creditLimit: 20000, availableCredit: 16800, currentMonthSpend: 1500}
      ];
      return $q.resolve(mockData);
    };
  }]);
})();