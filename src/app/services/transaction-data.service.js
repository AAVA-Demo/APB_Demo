(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['$http', '$q', function($http, $q) {
      var service = this;
      service.getCategorySpending = function() {
        return $http.get('/api/transactions', { params: { grouped: 'category' } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      service.getMonthlyTrend = function() {
        return $http.get('/api/transactions', { params: { grouped: 'month' } })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();