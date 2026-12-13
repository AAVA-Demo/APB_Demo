(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('cardDataService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      var cache = $cacheFactory('cardDataCache');
      this.fetchUserCards = function(userId) {
        var cacheKey = 'cards_' + userId;
        var cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards.replace(':userId', userId);
        return $http.get(url).then(function(response) {
          var mockData = [
            {cardId: 'c1', userId: userId, cardNumber: '4532123456789012', maskedCardNumber: '****9012', cardType: 'Visa', cardName: 'Visa Platinum', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000, currentBalance: 15000, expiryDate: '12/25', status: 'Active'},
            {cardId: 'c2', userId: userId, cardNumber: '5412345678901234', maskedCardNumber: '****1234', cardType: 'MasterCard', cardName: 'MasterCard Gold', creditLimit: 30000, availableCredit: 22000, outstandingAmount: 8000, currentBalance: 8000, expiryDate: '06/26', status: 'Active'},
            {cardId: 'c3', userId: userId, cardNumber: '378282246310005', maskedCardNumber: '****0005', cardType: 'Amex', cardName: 'Amex Blue', creditLimit: 40000, availableCredit: 30000, outstandingAmount: 10000, currentBalance: 10000, expiryDate: '09/24', status: 'Active'}
          ];
          cache.put(cacheKey, mockData);
          return mockData;
        }).catch(function(error) {
          console.error('Failed to fetch cards:', error);
          return [];
        });
      };
    }]);
})();