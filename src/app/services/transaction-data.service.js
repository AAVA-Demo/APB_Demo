(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .service('TransactionDataService', ['$http', '$q', '$cacheFactory', 'AuthenticationService', function($http, $q, $cacheFactory, AuthenticationService) {
      var vm = this;
      var transactionCache = $cacheFactory('transactionCache');
      vm.getTransactions = function(userId, months) {
        var deferred = $q.defer();
        var cacheKey = userId + '_' + (months || 12);
        var cached = transactionCache.get(cacheKey);
        if (cached) {
          deferred.resolve(cached);
        } else {
          var token = AuthenticationService.getToken();
          var url = '/api/transactions?userId=' + userId + '&months=' + (months || 12);
          $http.get(url, {
            headers: {'Authorization': 'Bearer ' + token}
          })
          .then(function(response) {
            transactionCache.put(cacheKey, response.data);
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            var mockTransactions = [];
            var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
            var merchants = ['Starbucks', 'Shell Gas', 'Amazon', 'Delta Airlines', 'AMC Theaters', 'Electric Co', 'City Hospital', 'University', 'Misc Store'];
            for (var i = 0; i < (months || 12); i++) {
              for (var j = 0; j < 20; j++) {
                var date = new Date();
                date.setMonth(date.getMonth() - i);
                date.setDate(Math.floor(Math.random() * 28) + 1);
                var catIndex = Math.floor(Math.random() * categories.length);
                mockTransactions.push({
                  transactionId: 't_' + i + '_' + j,
                  cardId: 'card' + (Math.floor(Math.random() * 3) + 1),
                  amount: Math.floor(Math.random() * 500) + 10,
                  currency: 'USD',
                  merchantName: merchants[catIndex],
                  category: categories[catIndex],
                  transactionDate: date,
                  description: categories[catIndex] + ' purchase',
                  transactionType: 'debit'
                });
              }
            }
            transactionCache.put(cacheKey, mockTransactions);
            deferred.resolve(mockTransactions);
          });
        }
        return deferred.promise;
      };
    }]);
})();