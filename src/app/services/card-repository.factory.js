(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardRepositoryFactory', ['$resource', function($resource) {
    return $resource('/api/cards/:cardId', { cardId: '@cardId' }, {
      fetchCards: {
        method: 'GET',
        url: '/api/users/:userId/cards',
        isArray: true,
        interceptor: {
          response: function(response) {
            return response.data || [
              { cardId: 'card1', userId: 'user123', cardNumber: '****1234', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'Bank A', creditLimit: 20000, availableCredit: 12000, outstandingAmount: 8000, expiryDate: '12/2026', isActive: true },
              { cardId: 'card2', userId: 'user123', cardNumber: '****5678', cardHolderName: 'John Doe', cardType: 'MasterCard', issuer: 'Bank B', creditLimit: 15000, availableCredit: 10500, outstandingAmount: 4500, expiryDate: '06/2025', isActive: true },
              { cardId: 'card3', userId: 'user123', cardNumber: '****9012', cardHolderName: 'John Doe', cardType: 'Amex', issuer: 'Bank C', creditLimit: 15000, availableCredit: 10000, outstandingAmount: 5000, expiryDate: '03/2027', isActive: true }
            ];
          }
        }
      },
      getCard: {
        method: 'GET',
        isArray: false,
        interceptor: {
          response: function(response) {
            return response.data || { cardId: 'card1', userId: 'user123', cardNumber: '****1234', cardHolderName: 'John Doe', cardType: 'Visa', issuer: 'Bank A', creditLimit: 20000, availableCredit: 12000, outstandingAmount: 8000, expiryDate: '12/2026', isActive: true };
          }
        }
      }
    });
  }]);
})();