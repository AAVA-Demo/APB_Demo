(function() {
  'use strict';
  angular.module('app.dashboard')
    .factory('CardDataService', ['$http', '$q', function($http, $q) {
      return {
        getCardSummary: function() {
          return $http.get('/api/cards/summary')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching card summary:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();