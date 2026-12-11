(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/transactions';
      this.getTransactions = function(page, pageSize, filters) {
        page = page || 1;
        pageSize = pageSize || 20;
        let url = API_BASE + '?page=' + page + '&size=' + pageSize;
        if (filters) {
          if (filters.cardId) url += '&cardId=' + filters.cardId;
          if (filters.startDate) url += '&startDate=' + filters.startDate;
          if (filters.endDate) url += '&endDate=' + filters.endDate;
          if (filters.minAmount) url += '&minAmount=' + filters.minAmount;
          if (filters.maxAmount) url += '&maxAmount=' + filters.maxAmount;
          if (filters.merchant) url += '&merchant=' + encodeURIComponent(filters.merchant);
        }
        return $http.get(url).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Failed to fetch transactions:', error);
          return $q.reject(error);
        });
      };
      this.getTransactionDetail = function(transactionId) {
        return $http.get(API_BASE + '/' + transactionId).then(function(response) {
          return response.data;
        });
      };
    }]);
})();