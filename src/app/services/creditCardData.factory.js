(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('creditCardDataFactory', ['$resource', 'API_ENDPOINTS', function($resource, API_ENDPOINTS) {
      return $resource(API_ENDPOINTS.cardsSummary, {}, {
        query: {method: 'GET', isArray: true, interceptor: {
          response: function(response) {
            if (!response.data || response.data.length === 0) {
              return [{
                cardId: 'card001',
                cardNumber: '**** **** **** 1234',
                cardType: 'Visa',
                bankName: 'ABC Bank',
                creditLimit: 50000,
                balance: 15000,
                availableCredit: 35000,
                currentMonthSpend: 8500,
                outstandingAmount: 15000,
                monthlySpend: 8500,
                lastUpdated: new Date()
              }, {
                cardId: 'card002',
                cardNumber: '**** **** **** 5678',
                cardType: 'MasterCard',
                bankName: 'XYZ Bank',
                creditLimit: 75000,
                balance: 22000,
                availableCredit: 53000,
                currentMonthSpend: 12000,
                outstandingAmount: 22000,
                monthlySpend: 12000,
                lastUpdated: new Date()
              }, {
                cardId: 'card003',
                cardNumber: '**** **** **** 9012',
                cardType: 'Amex',
                bankName: 'PQR Bank',
                creditLimit: 100000,
                balance: 30000,
                availableCredit: 70000,
                currentMonthSpend: 15000,
                outstandingAmount: 30000,
                monthlySpend: 15000,
                lastUpdated: new Date()
              }];
            }
            return response.data;
          }
        }}
      });
    }]);
})();