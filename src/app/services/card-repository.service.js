(function() {
  'use strict';
  angular.module('creditCardApp').service('CardRepositoryService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
    const API_BASE = '/api';
    const cache = $cacheFactory('cardCache');
    this.getAllCards = function() {
      const cachedData = cache.get('allCards');
      if (cachedData) {
        return $q.resolve(cachedData);
      }
      return $http.get(API_BASE + '/cards').then(function(response) {
        const cards = response.data.map(function(card) {
          return {
            cardId: card.cardId,
            cardNumber: card.cardNumber,
            cardType: card.cardType,
            cardHolderName: card.cardHolderName,
            creditLimit: card.creditLimit,
            currentBalance: card.currentBalance,
            availableCredit: card.creditLimit - card.currentBalance,
            expiryDate: card.expiryDate,
            isActive: card.isActive
          };
        });
        cache.put('allCards', cards);
        return cards;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.clearCache = function() {
      cache.removeAll();
    };
  }]);
})();