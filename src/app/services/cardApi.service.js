(function() {
  'use strict';
  angular.module('creditDashboardApp')
    .service('CardApiService', ['$http', '$q', function($http, $q) {
      var service = this;
      var baseUrl = '/api/cards';
      var transactionUrl = '/api/transactions';
      service.getCardData = function(cardIds) {
        if (!cardIds || cardIds.length === 0) {
          return $q.resolve([]);
        }
        var params = { ids: cardIds.join(',') };
        return $http.get(baseUrl, { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card data:', error);
            return $q.reject(error);
          });
      };
      service.getTransactions = function(cardIds, startDate, endDate) {
        if (!cardIds || cardIds.length === 0) {
          return $q.resolve([]);
        }
        var params = { cardIds: cardIds.join(',') };
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;
        return $http.get(transactionUrl, { params: params })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching transactions:', error);
            return $q.reject(error);
          });
      };
    }]);
})();