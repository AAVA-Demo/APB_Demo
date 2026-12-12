(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    const cache = {};
    this.fetchTransactions = function(filters) {
      const cacheKey = JSON.stringify(filters);
      if (cache[cacheKey]) {
        return $q.resolve(cache[cacheKey]);
      }
      const params = {
        startDate: filters.startDate,
        endDate: filters.endDate
      };
      if (filters.cardIds && filters.cardIds.length > 0) {
        params.cardIds = filters.cardIds.join(',');
      }
      if (filters.categories && filters.categories.length > 0) {
        params.categories = filters.categories.join(',');
      }
      return $http.get(API_BASE + '/transactions', { params: params }).then(function(response) {
        cache[cacheKey] = response.data;
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  TransactionService.$inject = ['$http', '$q'];
})();