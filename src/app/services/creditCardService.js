(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var cache = null;
      var cacheTimestamp = null;
      var CACHE_DURATION = 30000;
      function isCacheValid() {
        return cache && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_DURATION);
      }
      function getAllCards() {
        if (isCacheValid()) {
          return $q.resolve(cache);
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards)
          .then(function(response) {
            cache = response.data;
            cacheTimestamp = Date.now();
            return cache;
          })
          .catch(function(error) {
            if (cache) {
              return cache;
            }
            return getMockCards();
          });
      }
      function getMockCards() {
        return [
          {
            cardId: 'CC001',
            cardName: 'Platinum Rewards',
            cardNumber: '**** **** **** 1234',
            cardType: 'Visa',
            totalLimit: 50000,
            availableCredit: 35000,
            outstandingAmount: 15000,
            monthlySpend: 12500,
            status: 'Active',
            expiryDate: new Date('2026-12-31')
          },
          {
            cardId: 'CC002',
            cardName: 'Gold Cashback',
            cardNumber: '**** **** **** 5678',
            cardType: 'Mastercard',
            totalLimit: 30000,
            availableCredit: 22000,
            outstandingAmount: 8000,
            monthlySpend: 6500,
            status: 'Active',
            expiryDate: new Date('2025-08-31')
          },
          {
            cardId: 'CC003',
            cardName: 'Travel Elite',
            cardNumber: '**** **** **** 9012',
            cardType: 'Amex',
            totalLimit: 75000,
            availableCredit: 60000,
            outstandingAmount: 15000,
            monthlySpend: 18000,
            status: 'Active',
            expiryDate: new Date('2027-03-31')
          }
        ];
      }
      function getCardById(cardId) {
        return getAllCards().then(function(cards) {
          return cards.find(function(card) {
            return card.cardId === cardId;
          });
        });
      }
      function clearCache() {
        cache = null;
        cacheTimestamp = null;
      }
      return {
        getAllCards: getAllCards,
        getCardById: getCardById,
        clearCache: clearCache
      };
    }]);
})();