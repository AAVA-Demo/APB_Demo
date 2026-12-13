angular.module('creditCardApp')
  .service('TransactionService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
    this.getCardTransactions = function(cardId) {
      return $http.get(API_BASE_URL + '/api/transactions?cardId=' + cardId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
    this.getTransactions = function(dateRange, category) {
      var params = {};
      if (dateRange && dateRange.startDate) params.startDate = dateRange.startDate;
      if (dateRange && dateRange.endDate) params.endDate = dateRange.endDate;
      if (category) params.category = category;
      var queryString = Object.keys(params).map(function(key) {
        return key + '=' + encodeURIComponent(params[key]);
      }).join('&');
      return $http.get(API_BASE_URL + '/api/transactions?' + queryString)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
    };
  }]);