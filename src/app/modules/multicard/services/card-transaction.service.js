(function() {
  'use strict';
  angular.module('app.multicard')
    .service('CardTransactionService', ['$http', 'API_ENDPOINTS', 'AuthService', function($http, API_ENDPOINTS, AuthService) {
      const self = this;
      self.getCardSpendAnalysis = function(cardId) {
        const url = API_ENDPOINTS.CARD_SPEND_ANALYSIS.replace(':cardId', cardId);
        return $http.get(url, {
          headers: { 'Authorization': 'Bearer ' + AuthService.getAuthToken() }
        })
        .then(function(response) {
          return response.data || {};
        })
        .catch(function(error) {
          console.error('Failed to fetch card spend analysis:', error);
          return {};
        });
      };
    }]);
})();