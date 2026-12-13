(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionHistoryService', ['$http', '$q', function($http, $q) {
      this.getSpendAnalysis = function(cardIds) {
        var params = cardIds ? '?cardIds=' + cardIds.join(',') : '';
        return $http.get('/api/transactions' + params)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching spend analysis:', error);
            return $q.reject(error);
          });
      };
    }]);
})();