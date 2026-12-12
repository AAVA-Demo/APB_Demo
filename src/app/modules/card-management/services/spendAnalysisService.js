(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('spendAnalysisService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api/cards/spend-analysis';
      this.getCardWiseSpend = function(cardIds) {
        const params = cardIds ? '?cardIds=' + cardIds.join(',') : '';
        return $http.get(API_BASE + params)
          .then(function(response) {
            return response.data || [];
          })
          .catch(function(error) {
            console.error('Error fetching spend analysis:', error);
            return [];
          });
      };
      this.getCardSpendDetail = function(cardId) {
        return $http.get(API_BASE + '/' + cardId)
          .then(function(response) { return response.data; })
          .catch(function(error) { return $q.reject(error); });
      };
    }]);
})();