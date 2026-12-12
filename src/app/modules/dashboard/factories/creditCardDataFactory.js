(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('creditCardDataFactory', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api/cards';
      var factory = {};
      factory.fetchCards = function(userId) {
        return $http.get(API_BASE + '/' + userId)
          .then(function(response) {
            return response.data.cards || [];
          })
          .catch(function() {
            return [
              {cardId: 'card-001', cardNumber: '4532123456789012', cardType: 'Visa', creditLimit: 10000, outstanding: 2500, availableCredit: 7500, currentMonthSpend: 1200},
              {cardId: 'card-002', cardNumber: '5425233430109903', cardType: 'Mastercard', creditLimit: 15000, outstanding: 5000, availableCredit: 10000, currentMonthSpend: 2300},
              {cardId: 'card-003', cardNumber: '374245455400126', cardType: 'Amex', creditLimit: 20000, outstanding: 8000, availableCredit: 12000, currentMonthSpend: 3100}
            ];
          });
      };
      return factory;
    }]);
})();