angular.module('creditCardApp')
  .factory('TransactionDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var baseUrl = '/api/transactions';
    return {
      fetchTransactions: function(userId, filters) {
        var params = { userId: userId };
        if (filters) {
          angular.extend(params, filters);
        }
        return $http.get(baseUrl, {
          params: params,
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching transactions:', error);
          return $q.reject(error);
        });
      },
      fetchMonthlyTrend: function(userId, months) {
        return $http.get(baseUrl + '/monthly-trend', {
          params: { userId: userId, months: months || 6 },
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching monthly trend:', error);
          return $q.reject(error);
        });
      }
    };
  }]);