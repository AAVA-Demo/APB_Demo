(function() {
  'use strict';
  angular.module('transactionModule').factory('TransactionDataFactory', ['$http', '$q', 'AuthFactory', function($http, $q, AuthFactory) {
    var API_BASE = 'https://api.creditcard.demo';
    function getHeaders() {
      return {
        'Authorization': 'Bearer ' + AuthFactory.getToken(),
        'Content-Type': 'application/json'
      };
    }
    function buildQueryString(filterCriteria, pagination) {
      var params = [];
      if (filterCriteria) {
        if (filterCriteria.cardIds && filterCriteria.cardIds.length) {
          params.push('cardIds=' + filterCriteria.cardIds.join(','));
        }
        if (filterCriteria.startDate) {
          params.push('startDate=' + filterCriteria.startDate.toISOString());
        }
        if (filterCriteria.endDate) {
          params.push('endDate=' + filterCriteria.endDate.toISOString());
        }
        if (filterCriteria.minAmount) {
          params.push('minAmount=' + filterCriteria.minAmount);
        }
        if (filterCriteria.maxAmount) {
          params.push('maxAmount=' + filterCriteria.maxAmount);
        }
        if (filterCriteria.categories && filterCriteria.categories.length) {
          params.push('categories=' + filterCriteria.categories.join(','));
        }
        if (filterCriteria.merchant) {
          params.push('merchant=' + encodeURIComponent(filterCriteria.merchant));
        }
        if (filterCriteria.transactionType) {
          params.push('transactionType=' + filterCriteria.transactionType);
        }
      }
      if (pagination) {
        params.push('page=' + pagination.currentPage);
        params.push('pageSize=' + pagination.pageSize);
      }
      return params.length ? '?' + params.join('&') : '';
    }
    return {
      fetchTransactions: function(filterCriteria, pagination) {
        var queryString = buildQueryString(filterCriteria, pagination);
        return $http.get(API_BASE + '/api/transactions' + queryString, { headers: getHeaders() }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
      },
      fetchTransactionById: function(transactionId) {
        return $http.get(API_BASE + '/api/transactions/' + transactionId, { headers: getHeaders() }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching transaction:', error);
          return $q.reject(error);
        });
      }
    };
  }]);
})();