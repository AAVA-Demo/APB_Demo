(function() {
  'use strict';
  angular.module('app.transactions')
    .service('TransactionService', ['$http', '$q', function($http, $q) {
      var API_BASE = '/api/transactions';
      this.getTransactions = function(page, pageSize, filters) {
        var params = {
          page: page,
          size: pageSize
        };
        if (filters.searchText) {
          params.search = filters.searchText;
        }
        if (filters.category) {
          params.category = filters.category;
        }
        if (filters.cardId) {
          params.cardId = filters.cardId;
        }
        if (filters.dateFrom) {
          params.dateFrom = filters.dateFrom;
        }
        if (filters.dateTo) {
          params.dateTo = filters.dateTo;
        }
        return $http.get(API_BASE, { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.getTransactionById = function(id) {
        return $http.get(API_BASE + '/' + id)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();