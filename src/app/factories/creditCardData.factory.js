(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
      return {
        fetchAllCards: function() {
          return $http.get('/api/cards').then(function(response) {
            return response.data;
          }).catch(function() {
            return [
              { cardId: 'C001', cardNumber: '4532123456789012', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, monthlySpend: 8500 },
              { cardId: 'C002', cardNumber: '5425233430109903', cardType: 'MasterCard', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, monthlySpend: 6920.50 },
              { cardId: 'C003', cardNumber: '374245455400126', cardType: 'Amex', creditLimit: 100000, availableCredit: 92000, outstandingBalance: 8000, monthlySpend: 0 }
            ];
          });
        }
      };
    }]);
})();