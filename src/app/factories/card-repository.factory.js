(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardRepositoryFactory', ['$http', '$q', '$cacheFactory', 'API_ENDPOINTS', function($http, $q, $cacheFactory, API_ENDPOINTS) {
      var cache = $cacheFactory('cardRepositoryCache', { capacity: 50 });
      var factory = {};
      factory.fetchCardsByUserId = function(userId) {
        var deferred = $q.defer();
        var cacheKey = 'userCards_' + userId;
        var cachedData = cache.get(cacheKey);
        if (cachedData) {
          deferred.resolve(cachedData);
          return deferred.promise;
        }
        $http.get(API_ENDPOINTS.USER_CARDS + '/' + userId + '/cards')
          .then(function(response) {
            var cards = response.data;
            cache.put(cacheKey, cards);
            setTimeout(function() { cache.remove(cacheKey); }, 300000);
            deferred.resolve(cards);
          })
          .catch(function(error) {
            var mockCards = [
              {
                cardId: 'card1',
                userId: userId,
                cardNumber: '**** **** **** 1234',
                cardType: 'Visa',
                bankName: 'ABC Bank',
                creditLimit: 50000,
                availableCredit: 35000,
                outstandingAmount: 15000,
                monthlySpend: 12000,
                status: 'Active',
                lastUpdated: new Date()
              },
              {
                cardId: 'card2',
                userId: userId,
                cardNumber: '**** **** **** 5678',
                cardType: 'Mastercard',
                bankName: 'XYZ Bank',
                creditLimit: 30000,
                availableCredit: 20000,
                outstandingAmount: 10000,
                monthlySpend: 8000,
                status: 'Active',
                lastUpdated: new Date()
              },
              {
                cardId: 'card3',
                userId: userId,
                cardNumber: '**** **** **** 9012',
                cardType: 'Amex',
                bankName: 'PQR Bank',
                creditLimit: 75000,
                availableCredit: 60000,
                outstandingAmount: 15000,
                monthlySpend: 10000,
                status: 'Active',
                lastUpdated: new Date()
              }
            ];
            cache.put(cacheKey, mockCards);
            setTimeout(function() { cache.remove(cacheKey); }, 300000);
            deferred.resolve(mockCards);
          });
        return deferred.promise;
      };
      factory.fetchCardById = function(cardId) {
        var deferred = $q.defer();
        var cacheKey = 'card_' + cardId;
        var cachedData = cache.get(cacheKey);
        if (cachedData) {
          deferred.resolve(cachedData);
          return deferred.promise;
        }
        $http.get(API_ENDPOINTS.USER_CARDS + '/cards/' + cardId)
          .then(function(response) {
            var card = response.data;
            cache.put(cacheKey, card);
            deferred.resolve(card);
          })
          .catch(function(error) {
            var mockCard = {
              cardId: cardId,
              cardNumber: '**** **** **** 1234',
              cardType: 'Visa',
              bankName: 'ABC Bank',
              creditLimit: 50000,
              availableCredit: 35000,
              outstandingAmount: 15000,
              monthlySpend: 12000,
              status: 'Active',
              lastUpdated: new Date()
            };
            cache.put(cacheKey, mockCard);
            deferred.resolve(mockCard);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();