(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      var self = this;
      var baseUrl = '/api';
      self.getTransactionsByCategory = function(category, dateRange) {
        var params = { category: category };
        if (dateRange) {
          params.startDate = dateRange.start;
          params.endDate = dateRange.end;
        }
        return $http.get(baseUrl + '/transactions', { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      self.getTransactions = function(filters) {
        return $http.get(baseUrl + '/transactions', { params: filters })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();