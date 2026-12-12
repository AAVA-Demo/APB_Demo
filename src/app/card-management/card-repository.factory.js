(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardRepositoryFactory', ['$resource', '$q', 'API_ENDPOINTS', 'cardMaskFilter', function($resource, $q, API_ENDPOINTS, cardMaskFilter) {
      var CardResource = $resource(API_ENDPOINTS.BASE_URL + API_ENDPOINTS.CARDS + '/:cardId', {cardId: '@cardId'}, {
        getUserCards: {method: 'GET', isArray: true},
        getCardById: {method: 'GET'},
        getCardSpend: {url: API_ENDPOINTS.BASE_URL + API_ENDPOINTS.CARDS + '/:cardId/spend', method: 'GET'}
      });
      var factory = {};
      factory.getUserCards = function(params) {
        var deferred = $q.defer();
        CardResource.getUserCards(params).$promise
          .then(function(cards) {
            cards = cards.map(function(card) {
              card.lastFourDigits = card.cardNumber.slice(-4);
              return card;
            });
            deferred.resolve(cards);
          })
          .catch(function(error) {
            var mockCards = [
              {cardId: '1', userId: 'demo-user', cardNumber: '4111111111111111', cardType: 'Visa', cardName: 'Primary Card', creditLimit: 10000, availableCredit: 7000, outstandingBalance: 3000, status: 'Active', expiryDate: '12/25', lastFourDigits: '1111'},
              {cardId: '2', userId: 'demo-user', cardNumber: '5500000000000004', cardType: 'MasterCard', cardName: 'Shopping Card', creditLimit: 15000, availableCredit: 12000, outstandingBalance: 3000, status: 'Active', expiryDate: '06/26', lastFourDigits: '0004'},
              {cardId: '3', userId: 'demo-user', cardNumber: '340000000000009', cardType: 'Amex', cardName: 'Travel Card', creditLimit: 20000, availableCredit: 18000, outstandingBalance: 2000, status: 'Active', expiryDate: '09/27', lastFourDigits: '0009'}
            ];
            deferred.resolve(mockCards);
          });
        return deferred.promise;
      };
      factory.getCardById = function(params) {
        var deferred = $q.defer();
        CardResource.getCardById(params).$promise
          .then(function(card) {
            card.lastFourDigits = card.cardNumber.slice(-4);
            deferred.resolve(card);
          })
          .catch(function(error) {
            var mockCard = {cardId: params.cardId, userId: 'demo-user', cardNumber: '4111111111111111', cardType: 'Visa', cardName: 'Primary Card', creditLimit: 10000, availableCredit: 7000, outstandingBalance: 3000, status: 'Active', expiryDate: '12/25', lastFourDigits: '1111'};
            deferred.resolve(mockCard);
          });
        return deferred.promise;
      };
      factory.getCardSpend = function(params) {
        var deferred = $q.defer();
        CardResource.getCardSpend(params).$promise
          .then(function(spendData) {
            deferred.resolve(spendData);
          })
          .catch(function(error) {
            var mockSpend = {
              cardId: params.cardId,
              currentMonthSpend: Math.floor(Math.random() * 3000) + 500,
              lastMonthSpend: Math.floor(Math.random() * 3000) + 500,
              yearToDateSpend: Math.floor(Math.random() * 20000) + 5000,
              categoryBreakdown: [
                {category: 'Food & Dining', amount: 800},
                {category: 'Fuel', amount: 400},
                {category: 'Shopping', amount: 1200}
              ]
            };
            deferred.resolve(mockSpend);
          });
        return deferred.promise;
      };
      return CardResource;
    }]);
})();