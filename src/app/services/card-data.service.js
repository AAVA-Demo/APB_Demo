(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      const self = this;
      self.getAllCards = function() {
        return $http.get(API_ENDPOINTS.cards, { cache: true })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card data:', error);
            return $q.reject(error);
          });
      };
      self.getMockCards = function() {
        return $q.resolve([
          {
            cardId: 'C001',
            cardNumber: '**** 1234',
            cardType: 'Visa',
            creditLimit: 20000,
            availableCredit: 15000,
            outstandingBalance: 5000,
            monthlySpend: 2300,
            lastTransactionDate: new Date('2024-01-15')
          },
          {
            cardId: 'C002',
            cardNumber: '**** 5678',
            cardType: 'MasterCard',
            creditLimit: 15000,
            availableCredit: 12000,
            outstandingBalance: 3000,
            monthlySpend: 1200,
            lastTransactionDate: new Date('2024-01-14')
          },
          {
            cardId: 'C003',
            cardNumber: '**** 9012',
            cardType: 'Visa',
            creditLimit: 15000,
            availableCredit: 11500,
            outstandingBalance: 3500,
            monthlySpend: 750.75,
            lastTransactionDate: new Date('2024-01-13')
          }
        ]);
      };
    }]);
})();