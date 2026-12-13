(function() {
  'use strict';
  angular.module('multiCardModule')
    .service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getCardDetails = function(cardIds) {
        var mockCards = [
          { cardId: 'card001', cardNumber: '**** **** **** 1234', cardHolderName: 'John Doe', cardType: 'VISA', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 12000, expiryDate: '12/25', status: 'ACTIVE' },
          { cardId: 'card002', cardNumber: '**** **** **** 5678', cardHolderName: 'John Doe', cardType: 'MASTERCARD', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 6500, expiryDate: '08/26', status: 'ACTIVE' },
          { cardId: 'card003', cardNumber: '**** **** **** 9012', cardHolderName: 'John Doe', cardType: 'AMEX', creditLimit: 70000, availableCredit: 41321.10, outstandingAmount: 28678.90, monthlySpend: 27178.90, expiryDate: '03/27', status: 'ACTIVE' },
          { cardId: 'card004', cardNumber: '**** **** **** 3456', cardHolderName: 'John Doe', cardType: 'VISA', creditLimit: 25000, availableCredit: 25000, outstandingAmount: 0, monthlySpend: 0, expiryDate: '11/24', status: 'ACTIVE' }
        ];
        return $q.resolve(mockCards);
      };
    }]);
})();