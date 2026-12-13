(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('creditCardCache');
      var apiBase = '/api/creditcards';
      var mockCards = [
        {
          cardId: 'CC001',
          cardNumber: '**** **** **** 1234',
          cardType: 'Visa',
          cardholderName: 'John Doe',
          expiryDate: '12/25',
          creditLimit: 50000,
          currentBalance: 15000,
          availableCredit: 35000,
          outstandingAmount: 15000,
          minimumDue: 1500,
          dueDate: new Date('2024-02-15'),
          status: 'Active',
          issuingBank: 'HDFC Bank'
        },
        {
          cardId: 'CC002',
          cardNumber: '**** **** **** 5678',
          cardType: 'Mastercard',
          cardholderName: 'John Doe',
          expiryDate: '06/26',
          creditLimit: 100000,
          currentBalance: 45000,
          availableCredit: 55000,
          outstandingAmount: 45000,
          minimumDue: 4500,
          dueDate: new Date('2024-02-20'),
          status: 'Active',
          issuingBank: 'ICICI Bank'
        },
        {
          cardId: 'CC003',
          cardNumber: '**** **** **** 9012',
          cardType: 'Amex',
          cardholderName: 'John Doe',
          expiryDate: '09/24',
          creditLimit: 75000,
          currentBalance: 20000,
          availableCredit: 55000,
          outstandingAmount: 20000,
          minimumDue: 2000,
          dueDate: new Date('2024-02-10'),
          status: 'Active',
          issuingBank: 'American Express'
        }
      ];
      return {
        fetchAllCards: function() {
          var cached = cache.get('allCards');
          if (cached) {
            return $q.resolve(cached);
          }
          return $q.resolve(mockCards).then(function(cards) {
            cache.put('allCards', cards);
            return cards;
          });
        },
        getCardById: function(cardId) {
          return this.fetchAllCards().then(function(cards) {
            return cards.find(function(card) { return card.cardId === cardId; });
          });
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();