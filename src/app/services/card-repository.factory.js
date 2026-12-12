angular.module('creditCardApp')
  .factory('CardRepositoryFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var baseUrl = '/api/cards';
    return {
      getCards: function(userId) {
        return $http.get(baseUrl + '?userId=' + userId, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
      },
      getCardSpend: function(cardId) {
        return $http.get(baseUrl + '/' + cardId + '/spend', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching card spend:', error);
          return $q.reject(error);
        });
      },
      getCardById: function(cardId) {
        return $http.get(baseUrl + '/' + cardId, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching card details:', error);
          return $q.reject(error);
        });
      }
    };
  }]);