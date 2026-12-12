(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('AnalyticsApiFactory', ['$resource', 'API_CONFIG', function($resource, API_CONFIG) {
      return $resource(API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions, {}, {
        getTransactions: {
          method: 'GET',
          isArray: true,
          timeout: API_CONFIG.timeout,
          interceptor: {
            response: function(response) {
              return response.data || generateMockTransactions();
            },
            responseError: function(response) {
              return generateMockTransactions();
            }
          }
        }
      });
      function generateMockTransactions() {
        var categories = ['FOOD_DINING', 'FUEL', 'SHOPPING', 'TRAVEL', 'ENTERTAINMENT', 'UTILITIES', 'HEALTHCARE', 'EDUCATION', 'MISCELLANEOUS'];
        var transactions = [];
        for (var i = 0; i < 12; i++) {
          var month = new Date();
          month.setMonth(month.getMonth() - i);
          var monthStr = month.toISOString().substring(0, 7);
          categories.forEach(function(cat) {
            transactions.push({
              transactionId: 'txn-' + i + '-' + cat,
              cardId: 'card-00' + (Math.floor(Math.random() * 3) + 1),
              amount: Math.random() * 5000 + 500,
              category: cat,
              merchant: 'Merchant ' + cat,
              transactionDate: month.toISOString(),
              description: 'Transaction for ' + cat
            });
          });
        }
        return transactions;
      }
    }]);
})();