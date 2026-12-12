(function() {
  'use strict';
  angular.module('creditCardApp').service('SpendAnalysisService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.compareCards = function(cardIds) {
      return $http.post(API_BASE + '/cards/compare', { cardIds: cardIds }).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getCardSpendAnalysis = function(cardId) {
      return $http.get(API_BASE + '/cards/' + cardId + '/spend-analysis').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  SpendAnalysisService.$inject = ['$http', '$q'];
})();