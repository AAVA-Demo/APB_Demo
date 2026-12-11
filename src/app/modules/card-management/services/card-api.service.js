(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardApiService', ['$http', '$q', '$interval', '$rootScope', function($http, $q, $interval, $rootScope) {
      var API_BASE = '/api';
      var cache = null;
      var cacheTime = null;
      var CACHE_DURATION = 300000;
      var refreshInterval = null;
      this.getCardsByIds = function(cardIds) {
        if (cache && cacheTime && (Date.now() - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return $http.get(API_BASE + '/cards', {params: {ids: cardIds.join(',')}})
          .then(function(response) {
            cache = response.data;
            cacheTime = Date.now();
            return cache;
          })
          .catch(function(error) {
            if (error.status === -1) {
              var mockCards = [
                {cardId: 'c1', userId: 'u1', cardNumber: '**** **** **** 1234', cardType: 'Visa', issuer: 'HDFC Bank', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, monthlySpend: 8500, lastRefreshed: new Date()},
                {cardId: 'c2', userId: 'u1', cardNumber: '**** **** **** 5678', cardType: 'MasterCard', issuer: 'ICICI Bank', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000, monthlySpend: 5200, lastRefreshed: new Date()},
                {cardId: 'c3', userId: 'u1', cardNumber: '**** **** **** 9012', cardType: 'Amex', issuer: 'American Express', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000, monthlySpend: 12000, lastRefreshed: new Date()},
                {cardId: 'c4', userId: 'u1', cardNumber: '**** **** **** 3456', cardType: 'Visa', issuer: 'SBI Card', creditLimit: 40000, availableCredit: 30000, outstandingAmount: 10000, monthlySpend: 6500, lastRefreshed: new Date()}
              ];
              cache = mockCards;
              cacheTime = Date.now();
              return $q.resolve(mockCards);
            }
            return $q.reject(error);
          });
      };
      this.getCardById = function(cardId) {
        return this.getCardsByIds([cardId])
          .then(function(cards) {
            var card = cards.find(function(c) { return c.cardId === cardId; });
            return card || $q.reject('Card not found');
          });
      };
      this.startAutoRefresh = function() {
        if (refreshInterval) return;
        refreshInterval = $interval(function() {
          cache = null;
          $rootScope.$broadcast('cards:updated');
        }, CACHE_DURATION);
      };
      this.stopAutoRefresh = function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
          refreshInterval = null;
        }
      };
    }]);
})();