(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiService', ['$http', '$q', function($http, $q) {
      var baseUrl = '/api';
      var mockMode = true;
      
      function getMockData(endpoint) {
        var mockData = {
          '/api/cards/summary': {
            totalCreditLimit: 50000,
            cards: [
              {cardId: 'c1', creditLimit: 20000},
              {cardId: 'c2', creditLimit: 15000},
              {cardId: 'c3', creditLimit: 15000}
            ]
          },
          '/api/transactions/summary': {
            monthlySpend: 8500,
            outstandingAmount: 12300
          },
          '/api/cards': [
            {
              cardId: 'c1',
              cardName: 'Visa Platinum',
              cardNumber: '**** 1234',
              cardType: 'Visa',
              creditLimit: 20000,
              availableCredit: 15000,
              outstandingAmount: 5000,
              monthlySpend: 3200,
              lastTransactionDate: new Date('2024-01-15')
            },
            {
              cardId: 'c2',
              cardName: 'MasterCard Gold',
              cardNumber: '**** 5678',
              cardType: 'MasterCard',
              creditLimit: 15000,
              availableCredit: 11000,
              outstandingAmount: 4000,
              monthlySpend: 2800,
              lastTransactionDate: new Date('2024-01-14')
            },
            {
              cardId: 'c3',
              cardName: 'Amex Blue',
              cardNumber: '**** 9012',
              cardType: 'Amex',
              creditLimit: 15000,
              availableCredit: 11700,
              outstandingAmount: 3300,
              monthlySpend: 2500,
              lastTransactionDate: new Date('2024-01-13')
            }
          ],
          '/api/transactions/card/c1/summary': {monthlySpend: 3200},
          '/api/transactions/card/c2/summary': {monthlySpend: 2800},
          '/api/transactions/card/c3/summary': {monthlySpend: 2500},
          '/api/transactions': [
            {id: 't1', amount: 150, category: 'Food & Dining', date: '2024-01-15'},
            {id: 't2', amount: 80, category: 'Fuel', date: '2024-01-14'},
            {id: 't3', amount: 500, category: 'Shopping', date: '2024-01-13'},
            {id: 't4', amount: 200, category: 'Travel', date: '2024-01-12'},
            {id: 't5', amount: 100, category: 'Entertainment', date: '2024-01-11'},
            {id: 't6', amount: 120, category: 'Utilities', date: '2024-01-10'},
            {id: 't7', amount: 300, category: 'Healthcare', date: '2024-01-09'},
            {id: 't8', amount: 250, category: 'Education', date: '2024-01-08'},
            {id: 't9', amount: 100, category: 'Miscellaneous', date: '2024-01-07'}
          ],
          '/api/analytics/trends': [
            {month: 'Oct 2023', totalSpend: 7200},
            {month: 'Nov 2023', totalSpend: 7800},
            {month: 'Dec 2023', totalSpend: 9500},
            {month: 'Jan 2024', totalSpend: 8500}
          ]
        };
        return mockData[endpoint] || {};
      }
      
      function get(endpoint) {
        if (mockMode) {
          return $q.resolve({data: getMockData(endpoint)});
        }
        return $http.get(baseUrl + endpoint)
          .catch(function(error) {
            console.error('API Error:', error);
            return $q.reject(error);
          });
      }
      
      function post(endpoint, data) {
        if (mockMode) {
          return $q.resolve({data: getMockData(endpoint)});
        }
        return $http.post(baseUrl + endpoint, data)
          .catch(function(error) {
            console.error('API Error:', error);
            return $q.reject(error);
          });
      }
      
      return {
        get: get,
        post: post
      };
    }]);
})();