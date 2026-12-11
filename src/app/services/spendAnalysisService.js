(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('spendAnalysisService', ['$http', '$q', 'API_CONFIG', 'authService', function($http, $q, API_CONFIG, authService) {
      var service = {
        getMonthlyTrends: getMonthlyTrends
      };
      return service;
      function getMonthlyTrends(cardId) {
        var deferred = $q.defer();
        var mockTrends = [
          {cardId: cardId, month: '2023-10', totalSpend: 7500, transactionCount: 15},
          {cardId: cardId, month: '2023-11', totalSpend: 8200, transactionCount: 18},
          {cardId: cardId, month: '2023-12', totalSpend: 9100, transactionCount: 20},
          {cardId: cardId, month: '2024-01', totalSpend: 8500, transactionCount: 17}
        ];
        setTimeout(function() {
          deferred.resolve(mockTrends);
        }, 350);
        return deferred.promise;
      }
    }]);
})();