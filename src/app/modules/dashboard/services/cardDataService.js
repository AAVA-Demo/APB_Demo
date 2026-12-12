(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('cardDataService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/cards';
      return {
        getAllCardSummaries: function() {
          return $http.get(API_BASE + '/summary')
            .then(function(response) {
              return response.data || [];
            })
            .catch(function(error) {
              console.error('Error fetching card summaries:', error);
              return $q.reject(error);
            });
        },
        getCardById: function(cardId) {
          return $http.get(API_BASE + '/' + cardId)
            .then(function(response) { return response.data; })
            .catch(function(error) { return $q.reject(error); });
        }
      };
    }]);
})();