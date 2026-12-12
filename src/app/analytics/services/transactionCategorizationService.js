(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('transactionCategorizationService', ['$http', '$q', 'transactionRepositoryService', function($http, $q, transactionRepositoryService) {
      const categoryMapping = {
        'restaurant': 'Food & Dining',
        'cafe': 'Food & Dining',
        'grocery': 'Food & Dining',
        'petrol': 'Fuel',
        'gas': 'Fuel',
        'mall': 'Shopping',
        'store': 'Shopping',
        'flight': 'Travel',
        'hotel': 'Travel',
        'movie': 'Entertainment',
        'theatre': 'Entertainment',
        'electricity': 'Utilities',
        'water': 'Utilities',
        'hospital': 'Healthcare',
        'clinic': 'Healthcare',
        'school': 'Education',
        'university': 'Education'
      };
      
      function categorizeTransaction(transaction) {
        const merchant = (transaction.merchant || '').toLowerCase();
        for (const key in categoryMapping) {
          if (merchant.includes(key)) {
            return categoryMapping[key];
          }
        }
        return 'Miscellaneous';
      }
      
      this.getCategorizedSpending = function() {
        const deferred = $q.defer();
        transactionRepositoryService.fetchAllTransactions()
          .then(function(transactions) {
            const categorized = transactions.map(function(txn) {
              return angular.extend({}, txn, {category: categorizeTransaction(txn)});
            });
            deferred.resolve(categorized);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();