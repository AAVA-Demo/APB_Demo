(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .factory('CardDataService', ['ApiService', '$q', function(ApiService, $q) {
      return {
        getCardSummaries: function() {
          return ApiService.get('/api/cards/summary').then(function(response) {
            return response.data;
          }).catch(function(error) {
            console.error('Failed to fetch card summaries:', error);
            return $q.reject(error);
          });
        }
      };
    }]);
})();