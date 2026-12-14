(function() {
  'use strict';
  angular.module('creditDashboardModule')
    .factory('CardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var service = {
        getUserCards: getUserCards
      };
      return service;
      function getUserCards(userId) {
        var url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards;
        if (userId) {
          url += '?userId=' + userId;
        }
        return $http.get(url)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      }
    }]);
})();