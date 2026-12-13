(function() {
  'use strict';
  angular.module('creditCardApp').service('CardRepositoryService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = this;
    service.getCardsByUser = function(userId) {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '?userId=' + userId)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching user cards:', error);
          return $q.reject(error);
        });
    };
  }]);
})();