(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardDataService', ['$http', '$q', 'AuthService', '$cacheFactory', function($http, $q, AuthService, $cacheFactory) {
      var cache = $cacheFactory('cardDataCache');
      this.getAllCards = function() {
        var cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/cards', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          cache.put('allCards', response.data);
          return response.data;
        }).catch(function(error) {
          return getMockCards();
        });
      };
      this.getCardById = function(cardId) {
        return this.getAllCards().then(function(cards) {
          return cards.find(function(card) { return card.cardId === cardId; });
        });
      };
      function getMockCards() {
        return $q.resolve([
          { cardId: 'C001', cardNumber: '**** 1234', cardType: 'Visa', cardHolderName: 'John Doe', expiryDate: '12/25', creditLimit: 50000, availableCredit: 35000, outstandingBalance: 15000, monthlySpend: 8500, utilizationRate: 30 },
          { cardId: 'C002', cardNumber: '**** 5678', cardType: 'MasterCard', cardHolderName: 'John Doe', expiryDate: '06/26', creditLimit: 75000, availableCredit: 50000, outstandingBalance: 25000, monthlySpend: 12000, utilizationRate: 33 },
          { cardId: 'C003', cardNumber: '**** 9012', cardType: 'Amex', cardHolderName: 'John Doe', expiryDate: '03/27', creditLimit: 100000, availableCredit: 85000, outstandingBalance: 15000, monthlySpend: 5500, utilizationRate: 15 }
        ]);
      }
    }]);
})();