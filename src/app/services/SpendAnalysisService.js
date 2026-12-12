(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SpendAnalysisService', ['$http', '$q', 'apiEndpoints', function($http, $q, apiEndpoints) {
      this.getCardWiseSpend = function() {
        return $http.get(apiEndpoints.spendAnalysis)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card-wise spend:', error);
            return $q.reject(error);
          });
      };
      this.getCardSpend = function(cardId) {
        return $http.get(apiEndpoints.spendAnalysis + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card spend:', error);
            return $q.reject(error);
          });
      };
    }]);
})();