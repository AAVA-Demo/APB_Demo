(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', function($http, $q) {
    const self = this;
    const mockCards = [
      {cardId: 'CC001', cardName: 'Platinum Rewards', cardType: 'Credit', last4Digits: '4532', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 12000},
      {cardId: 'CC002', cardName: 'Gold Cashback', cardType: 'Credit', last4Digits: '8765', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, monthlySpend: 6500},
      {cardId: 'CC003', cardName: 'Travel Elite', cardType: 'Credit', last4Digits: '2341', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, monthlySpend: 10000}
    ];
    self.getAllCards = function() {
      return $q.resolve(mockCards);
    };
    self.getCardDetails = function(cardId) {
      const card = mockCards.find(c => c.cardId === cardId);
      return card ? $q.resolve(card) : $q.reject('Card not found');
    };
  }]);
})();