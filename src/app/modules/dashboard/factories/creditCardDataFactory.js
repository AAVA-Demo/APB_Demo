(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('creditCardDataFactory', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      return {
        fetchCardSummaries: function() {
          return $http.get(API_ENDPOINTS.CARD_SUMMARY)
            .then(function(response) {
              return response.data;
            })
            .catch(function(err) {
              console.error('Error fetching card summaries:', err);
              return $q.reject(err);
            });
        }
      };
    }]);
})();