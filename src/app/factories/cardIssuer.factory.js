(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardIssuerFactory', ['$http', 'AuthService', '$q', function($http, AuthService, $q) {
      return {
        fetchCardDetails: function() {
          return $http.get('/api/cards/details', {
            headers: { Authorization: 'Bearer ' + AuthService.getAuthToken() }
          }).then(function(response) {
            return response.data;
          }).catch(function() {
            return [
              { cardId: 'C001', cardNumber: '4532123456789012', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'HDFC Bank', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, monthlySpend: 8500, expiryDate: '12/25', isActive: true },
              { cardId: 'C002', cardNumber: '5425233430109903', cardHolderName: 'John Doe', cardType: 'MasterCard', issuer: 'ICICI Bank', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, monthlySpend: 6920.50, expiryDate: '08/26', isActive: true },
              { cardId: 'C003', cardNumber: '374245455400126', cardHolderName: 'John Doe', cardType: 'Amex', issuer: 'American Express', creditLimit: 100000, availableCredit: 92000, outstandingBalance: 8000, monthlySpend: 0, expiryDate: '03/27', isActive: true }
            ];
          });
        }
      };
    }]);
})();