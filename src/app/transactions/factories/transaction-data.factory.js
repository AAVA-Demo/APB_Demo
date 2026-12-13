(function() {
  'use strict';
  angular.module('creditCard.transactions').factory('TransactionDataFactory', ['$http', '$q', function($http, $q) {
    return {
      fetchTransactions: function(params) {
        const queryParams = [];
        if (params) {
          if (params.page) queryParams.push('page=' + params.page);
          if (params.size) queryParams.push('size=' + params.size);
          if (params.category) queryParams.push('category=' + params.category);
          if (params.startDate) queryParams.push('startDate=' + params.startDate);
          if (params.endDate) queryParams.push('endDate=' + params.endDate);
          if (params.cardId) queryParams.push('cardId=' + params.cardId);
        }
        const url = '/api/transactions' + (queryParams.length > 0 ? '?' + queryParams.join('&') : '');
        return $http.get(url).then(function(response) {
          return {
            transactions: response.data.transactions || response.data,
            totalCount: response.data.totalCount || (response.data.transactions ? response.data.transactions.length : response.data.length)
          };
        }).catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
      }
    };
  }]);
})();