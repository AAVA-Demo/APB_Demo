(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('spendAnalysisService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      this.getMonthlyTrends = function(cardId) {
        const url = API_ENDPOINTS.CARD_TRENDS.replace(':cardId', cardId);
        return $http.get(url)
          .then(function(response) {
            return response.data;
          })
          .catch(function(err) {
            console.error('Error fetching monthly trends:', err);
            return $q.reject(err);
          });
      };
      this.compareCards = function(cardIds) {
        const promises = cardIds.map(function(id) {
          return this.getMonthlyTrends(id);
        }.bind(this));
        return $q.all(promises);
      };
    }]);
})();