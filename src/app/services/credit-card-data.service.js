(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      var cache = $cacheFactory('creditCardCache');
      var service = {
        getConsolidatedKPIs: getConsolidatedKPIs,
        getCardsByIds: getCardsByIds,
        getAllCards: getAllCards
      };
      return service;
      function getConsolidatedKPIs(userId) {
        var cacheKey = 'kpis_' + userId;
        var cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        return $http.get('/api/cards/kpis', {params: {userId: userId}})
          .then(function(response) {
            var data = response.data || generateMockKPIs();
            cache.put(cacheKey, data);
            setTimeout(function() { cache.remove(cacheKey); }, 300000);
            return data;
          })
          .catch(function() {
            var mockData = generateMockKPIs();
            return mockData;
          });
      }
      function getCardsByIds(cardIds) {
        var promises = cardIds.map(function(id) {
          return $http.get('/api/cards/' + id)
            .then(function(response) { return response.data; })
            .catch(function() { return generateMockCard(id); });
        });
        return $q.all(promises);
      }
      function getAllCards(userId) {
        return $http.get('/api/cards', {params: {userId: userId}})
          .then(function(response) {
            return response.data;
          })
          .catch(function() {
            return generateMockCards();
          });
      }
      function generateMockKPIs() {
        return {
          monthlySpend: 4250.75,
          totalCreditLimit: 50000,
          availableCredit: 32500,
          outstandingAmount: 17500,
          lastUpdated: new Date().toISOString(),
          cardCount: 3
        };
      }
      function generateMockCard(cardId) {
        return {
          cardId: cardId,
          cardNumber: '**** **** **** ' + Math.floor(1000 + Math.random() * 9000),
          cardHolderName: 'John Doe',
          cardType: ['Visa', 'MasterCard', 'Amex'][Math.floor(Math.random() * 3)],
          totalLimit: 15000 + Math.floor(Math.random() * 20000),
          availableCredit: 8000 + Math.floor(Math.random() * 10000),
          outstandingAmount: 3000 + Math.floor(Math.random() * 5000),
          status: 'Active',
          expiryDate: '2026-12-31'
        };
      }
      function generateMockCards() {
        return [
          generateMockCard('card-001'),
          generateMockCard('card-002'),
          generateMockCard('card-003')
        ];
      }
    }]);
})();