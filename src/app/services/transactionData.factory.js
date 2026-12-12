(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('transactionDataFactory', ['$resource', 'API_ENDPOINTS', function($resource, API_ENDPOINTS) {
      return $resource(API_ENDPOINTS.transactions, {}, {
        query: {method: 'GET', isArray: true, interceptor: {
          response: function(response) {
            if (!response.data || response.data.length === 0) {
              var mockTransactions = [];
              var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
              var merchants = ['Restaurant A', 'Gas Station B', 'Store C', 'Airline D', 'Cinema E', 'Electric Co', 'Hospital F', 'School G', 'Other H'];
              var now = new Date();
              for (var i = 0; i < 12; i++) {
                var month = new Date(now.getFullYear(), now.getMonth() - i, 1);
                for (var j = 0; j < 20; j++) {
                  var catIndex = Math.floor(Math.random() * categories.length);
                  mockTransactions.push({
                    transactionId: 'txn' + i + '_' + j,
                    cardId: 'card00' + (Math.floor(Math.random() * 3) + 1),
                    amount: Math.floor(Math.random() * 5000) + 100,
                    category: categories[catIndex],
                    merchantName: merchants[catIndex],
                    transactionDate: new Date(month.getFullYear(), month.getMonth(), Math.floor(Math.random() * 28) + 1),
                    description: categories[catIndex] + ' purchase'
                  });
                }
              }
              return mockTransactions;
            }
            return response.data;
          }
        }}
      });
    }]);
})();