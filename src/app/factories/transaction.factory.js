(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      factory.getCategorizedTransactions = function() {
        var deferred = $q.defer();
        $http.get(API_ENDPOINTS.transactionsCategorized + '?period=12months')
          .then(function(response) {
            deferred.resolve(response.data);
          }, function(error) {
            var mockData = {
              currentMonth: [
                { category: 'Food & Dining', amount: 8000, transactionCount: 15 },
                { category: 'Fuel', amount: 4000, transactionCount: 8 },
                { category: 'Shopping', amount: 12000, transactionCount: 10 },
                { category: 'Travel', amount: 15000, transactionCount: 3 },
                { category: 'Entertainment', amount: 5000, transactionCount: 7 },
                { category: 'Utilities', amount: 3000, transactionCount: 5 },
                { category: 'Healthcare', amount: 2000, transactionCount: 2 },
                { category: 'Education', amount: 6000, transactionCount: 4 },
                { category: 'Miscellaneous', amount: 3000, transactionCount: 6 }
              ],
              totalCurrentMonth: 58000,
              trends: [
                { month: 'Jan 2026', totalSpend: 45000 },
                { month: 'Feb 2026', totalSpend: 48000 },
                { month: 'Mar 2026', totalSpend: 52000 },
                { month: 'Apr 2026', totalSpend: 50000 },
                { month: 'May 2026', totalSpend: 55000 },
                { month: 'Jun 2026', totalSpend: 53000 },
                { month: 'Jul 2026', totalSpend: 57000 },
                { month: 'Aug 2026', totalSpend: 54000 },
                { month: 'Sep 2026', totalSpend: 56000 },
                { month: 'Oct 2026', totalSpend: 59000 },
                { month: 'Nov 2026', totalSpend: 60000 },
                { month: 'Dec 2026', totalSpend: 58000 }
              ]
            };
            deferred.resolve(mockData);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();