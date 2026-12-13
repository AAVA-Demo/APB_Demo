(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var factory = {};
      factory.getMonthlyTransactions = function() {
        var deferred = $q.defer();
        var currentMonth = new Date().toISOString().substring(0, 7);
        $http.get(API_ENDPOINTS.transactions + '?month=' + currentMonth)
          .then(function(response) {
            deferred.resolve(response.data);
          }, function(error) {
            var mockData = [
              { transactionId: 'T001', amount: 5000, date: '2026-12-01', category: 'Food & Dining' },
              { transactionId: 'T002', amount: 3000, date: '2026-12-05', category: 'Fuel' },
              { transactionId: 'T003', amount: 8000, date: '2026-12-10', category: 'Shopping' },
              { transactionId: 'T004', amount: 12000, date: '2026-12-15', category: 'Travel' }
            ];
            deferred.resolve(mockData);
          });
        return deferred.promise;
      };
      return factory;
    }]);
})();