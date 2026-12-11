(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('DashboardApiService', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api';
      this.getCards = function() {
        return $http.get(API_BASE + '/creditcards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            if (error.status === -1) {
              return $q.resolve([
                {cardId: 'c1', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, lastUpdated: new Date()},
                {cardId: 'c2', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000, monthlySpend: 5200, lastUpdated: new Date()},
                {cardId: 'c3', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, monthlySpend: 12000, lastUpdated: new Date()}
              ]);
            }
            return $q.reject(error);
          });
      };
    }]);
})();