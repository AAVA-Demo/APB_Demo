(function() {
  'use strict';
  angular.module('creditCardModule')
    .factory('cardDataFactory', ['$resource', 'API_ENDPOINTS', function($resource, API_ENDPOINTS) {
      return $resource(API_ENDPOINTS.cards + '/:cardId', {cardId: '@cardId'}, {
        query: {method: 'GET', isArray: true, interceptor: {
          response: function(response) {
            if (!response.data || response.data.length === 0) {
              return [{
                cardId: 'card001',
                cardNumber: '**** **** **** 1234',
                cardType: 'Visa',
                bankName: 'ABC Bank',
                creditLimit: 50000,
                availableCredit: 35000,
                outstandingAmount: 15000,
                monthlySpend: 8500,
                lastUpdated: new Date()
              }, {
                cardId: 'card002',
                cardNumber: '**** **** **** 5678',
                cardType: 'MasterCard',
                bankName: 'XYZ Bank',
                creditLimit: 75000,
                availableCredit: 53000,
                outstandingAmount: 22000,
                monthlySpend: 12000,
                lastUpdated: new Date()
              }, {
                cardId: 'card003',
                cardNumber: '**** **** **** 9012',
                cardType: 'Amex',
                bankName: 'PQR Bank',
                creditLimit: 100000,
                availableCredit: 70000,
                outstandingAmount: 30000,
                monthlySpend: 15000,
                lastUpdated: new Date()
              }];
            }
            return response.data;
          }
        }},
        get: {method: 'GET'}
      });
    }]);
})();