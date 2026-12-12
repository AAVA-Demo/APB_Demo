(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .factory('TransactionDataFactory', ['$resource', '$q', 'API_ENDPOINTS', 'SPENDING_CATEGORIES', function($resource, $q, API_ENDPOINTS, SPENDING_CATEGORIES) {
      var TransactionResource = $resource(API_ENDPOINTS.BASE_URL + API_ENDPOINTS.TRANSACTIONS, {}, {
        getTransactions: {method: 'GET', isArray: true}
      });
      var factory = {};
      factory.getTransactions = function(params) {
        var deferred = $q.defer();
        TransactionResource.getTransactions(params).$promise
          .then(function(transactions) {
            deferred.resolve(transactions);
          })
          .catch(function(error) {
            var mockTransactions = [];
            var categories = SPENDING_CATEGORIES;
            var merchants = {
              'Food & Dining': ['Starbucks', 'Pizza Hut', 'McDonald\'s', 'Local Restaurant'],
              'Fuel': ['Shell Gas Station', 'BP Fuel', 'Exxon'],
              'Shopping': ['Amazon', 'Walmart', 'Target'],
              'Travel': ['Uber', 'Delta Airlines', 'Marriott Hotel'],
              'Entertainment': ['Netflix', 'Spotify', 'AMC Theaters'],
              'Utilities': ['Electric Company', 'Water Utility', 'Internet Provider'],
              'Healthcare': ['CVS Pharmacy', 'City Hospital', 'Dr. Smith Clinic'],
              'Education': ['University Bookstore', 'Online Course'],
              'Miscellaneous': ['Misc Store', 'Other']
            };
            for (var i = 0; i < 100; i++) {
              var category = categories[Math.floor(Math.random() * categories.length)];
              var merchantList = merchants[category] || ['Unknown'];
              var merchant = merchantList[Math.floor(Math.random() * merchantList.length)];
              var date = new Date();
              date.setDate(date.getDate() - Math.floor(Math.random() * 365));
              mockTransactions.push({
                transactionId: 'TXN' + (i + 1),
                cardId: 'card' + (Math.floor(Math.random() * 3) + 1),
                amount: Math.floor(Math.random() * 500) + 10,
                category: category,
                merchantName: merchant,
                transactionDate: date.toISOString(),
                description: category + ' purchase at ' + merchant
              });
            }
            deferred.resolve(mockTransactions);
          });
        return deferred.promise;
      };
      return TransactionResource;
    }]);
})();