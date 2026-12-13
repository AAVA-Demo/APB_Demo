(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardApiFactory', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.creditCards;
      return {
        fetchAllCards: function() {
          const mockData = [
            {cardId: 'CC001', cardNumber: '**** **** **** 1234', cardType: 'Visa', creditLimit: 50000, balance: 15000, availableCredit: 35000},
            {cardId: 'CC002', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', creditLimit: 75000, balance: 25000, availableCredit: 50000},
            {cardId: 'CC003', cardNumber: '**** **** **** 9012', cardType: 'Amex', creditLimit: 100000, balance: 40000, availableCredit: 60000}
          ];
          return $q.resolve(mockData);
        },
        fetchCardById: function(cardId) {
          return this.fetchAllCards().then(function(cards) {
            return cards.find(function(c) { return c.cardId === cardId; });
          });
        }
      };
    }]);
})();