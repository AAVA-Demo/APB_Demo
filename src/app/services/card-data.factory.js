angular.module('creditCardApp')
  .factory('CardDataFactory', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
    return {
      getCards: function(cardIds) {
        var idsParam = cardIds.join(',');
        return $http.get(API_BASE_URL + '/api/cards?ids=' + idsParam)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching cards by IDs:', error);
            return $q.reject(error);
          });
      }
    };
  }]);