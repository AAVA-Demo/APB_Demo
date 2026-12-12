(function() {
  'use strict';
  angular.module('creditCardApp').service('spendAnalysisService', ['creditCardFactory', '$http', '$q', function(creditCardFactory, $http, $q) {
    const self = this;
    self.getCardWiseSpend = function(cardId) {
      return $http.get('/api/cards/' + cardId + '/spend').then(function(response) {
        return response.data;
      }).catch(function(error) {
        console.error('Failed to fetch card-wise spend:', error);
        throw error;
      });
    };
    self.compareCardSpending = function(cardIds) {
      const promises = cardIds.map(function(cardId) {
        return self.getCardWiseSpend(cardId);
      });
      return $q.all(promises).then(function(results) {
        return results;
      });
    };
  }]);
})();