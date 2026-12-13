(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', '$cacheFactory', function($http, $q, $cacheFactory) {
      const cache = $cacheFactory('creditCardCache');
      const API_BASE = 'https://api.example.com';
      this.getCardSummaries = function(userId) {
        const cacheKey = 'summaries_' + userId;
        const cached = cache.get(cacheKey);
        if (cached) return $q.resolve(cached);
        return $http.get(API_BASE + '/api/cards/summary', { params: { userId: userId } })
          .then(response => {
            cache.put(cacheKey, response.data);
            return response.data;
          })
          .catch(() => {
            return [
              { cardId: 'card-001', creditLimit: 50000, availableCredit: 35000, outstandingAmount: 15000 },
              { cardId: 'card-002', creditLimit: 30000, availableCredit: 20000, outstandingAmount: 10000 },
              { cardId: 'card-003', creditLimit: 75000, availableCredit: 60000, outstandingAmount: 15000 },
              { cardId: 'card-004', creditLimit: 100000, availableCredit: 85000, outstandingAmount: 15000 },
              { cardId: 'card-005', creditLimit: 25000, availableCredit: 18000, outstandingAmount: 7000 }
            ];
          });
      };
      this.getCardDetails = function(cardIds) {
        const cacheKey = 'details_' + cardIds.join(',');
        const cached = cache.get(cacheKey);
        if (cached) return $q.resolve(cached);
        return $http.get(API_BASE + '/api/cards', { params: { cardIds: cardIds.join(',') } })
          .then(response => {
            cache.put(cacheKey, response.data);
            return response.data;
          })
          .catch(() => {
            return cardIds.map((id, idx) => ({
              cardId: id,
              userId: 'user-123',
              cardNumber: '**** **** **** ' + (1234 + idx),
              cardType: ['Visa', 'MasterCard', 'Amex', 'Visa', 'MasterCard'][idx % 5],
              cardName: ['Platinum Rewards', 'Gold Cashback', 'Travel Elite', 'Business Premium', 'Student Card'][idx % 5],
              creditLimit: [50000, 30000, 75000, 100000, 25000][idx % 5],
              availableCredit: [35000, 20000, 60000, 85000, 18000][idx % 5],
              outstandingAmount: [15000, 10000, 15000, 15000, 7000][idx % 5],
              expiryDate: '12/202' + (5 + idx % 3),
              status: 'Active'
            }));
          });
      };
    }]);
})();