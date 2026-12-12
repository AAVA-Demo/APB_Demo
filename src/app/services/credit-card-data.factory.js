angular.module('creditCardApp')
  .factory('CreditCardDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var baseUrl = '/api/cards';
    return {
      fetchAllCards: function(userId) {
        return $http.get(baseUrl + '?userId=' + userId, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching all cards:', error);
          return $q.reject(error);
        });
      },
      fetchMonthlySpend: function(userId) {
        return $http.get('/api/transactions/monthly-spend?userId=' + userId, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching monthly spend:', error);
          return $q.reject(error);
        });
      }
    };
  }]);