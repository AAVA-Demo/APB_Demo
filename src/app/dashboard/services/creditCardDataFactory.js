(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('creditCardDataFactory', ['$http', '$q', function($http, $q) {
      var API_BASE = 'https://api.creditcard.demo';
      var cache = null;

      return {
        getCreditCards: function() {
          return $http.get(API_BASE + '/api/cards')
            .then(function(response) {
              cache = response.data;
              return response.data;
            })
            .catch(function() {
              return [
                {cardId: 'card001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, currentMonthSpend: 8500, status: 'Active'},
                {cardId: 'card002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, currentMonthSpend: 12000, status: 'Active'},
                {cardId: 'card003', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 100000, availableCredit: 85000, outstandingBalance: 15000, currentMonthSpend: 9500, status: 'Active'}
              ];
            });
        }
      };
    }]);
})();