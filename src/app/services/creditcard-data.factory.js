(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    const baseUrl = '/api/cards';
    const mockCards = [
      {cardId: 'C001', cardNumber: '****1234', cardType: 'Visa', cardHolder: 'John Doe', totalLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, status: 'Active', expiryDate: '12/2026', isActive: true},
      {cardId: 'C002', cardNumber: '****5678', cardType: 'MasterCard', cardHolder: 'John Doe', totalLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 4200, status: 'Active', expiryDate: '06/2025', isActive: false},
      {cardId: 'C003', cardNumber: '****9012', cardType: 'Amex', cardHolder: 'John Doe', totalLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, monthlySpend: 12000, status: 'Active', expiryDate: '03/2027', isActive: false}
    ];
    return {
      fetchCards: function() {
        const deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve({data: mockCards});
        }, 300);
        return deferred.promise;
      },
      fetchCardDetails: function(cardId) {
        const deferred = $q.defer();
        setTimeout(function() {
          const card = mockCards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve({data: card});
          } else {
            deferred.reject({error: 'Card not found'});
          }
        }, 200);
        return deferred.promise;
      }
    };
  }]);
})();