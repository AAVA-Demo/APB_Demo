(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CreditCardService', ['$q', 'ApiGatewayService', function($q, ApiGatewayService) {
      this.fetchCards = function() {
        return ApiGatewayService.get('/api/creditcards').catch(function() {
          return [
            { cardId: 'C001', cardNumber: '**** 1234', cardHolderName: 'John Doe', cardType: 'Visa', creditLimit: 10000, currentBalance: 2500, availableCredit: 7500, status: 'Active', expiryDate: '12/25', lastTransactionDate: new Date('2024-01-15') },
            { cardId: 'C002', cardNumber: '**** 5678', cardHolderName: 'John Doe', cardType: 'Mastercard', creditLimit: 15000, currentBalance: 5000, availableCredit: 10000, status: 'Active', expiryDate: '06/26', lastTransactionDate: new Date('2024-01-14') },
            { cardId: 'C003', cardNumber: '**** 9012', cardHolderName: 'John Doe', cardType: 'Amex', creditLimit: 20000, currentBalance: 8000, availableCredit: 12000, status: 'Active', expiryDate: '03/27', lastTransactionDate: new Date('2024-01-13') }
          ];
        });
      };
    }]);
})();