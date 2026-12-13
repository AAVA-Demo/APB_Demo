(function() {
  'use strict';
  angular.module('creditCardModule').factory('CardDataFactory', ['ApiGatewayFactory', function(ApiGatewayFactory) {
    return {
      fetchCards: function() {
        return ApiGatewayFactory.get('/api/cards').catch(function() {
          return {
            data: [
              {cardId: 'c1', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, expiryDate: '12/25', issuer: 'HDFC Bank', isActive: true},
              {cardId: 'c2', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MasterCard', creditLimit: 100000, availableCredit: 80000, outstandingBalance: 20000, expiryDate: '06/26', issuer: 'ICICI Bank', isActive: true},
              {cardId: 'c3', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 75000, availableCredit: 60000, outstandingBalance: 15000, expiryDate: '03/27', issuer: 'American Express', isActive: true}
            ]
          };
        });
      }
    };
  }]);
})();