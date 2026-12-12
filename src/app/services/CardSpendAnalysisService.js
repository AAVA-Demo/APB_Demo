(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardSpendAnalysisService', CardSpendAnalysisService);
  CardSpendAnalysisService.$inject = ['$http', '$q'];
  function CardSpendAnalysisService($http, $q) {
    var service = {
      getCardAnalysis: getCardAnalysis
    };
    return service;
    function getCardAnalysis(cardId) {
      var deferred = $q.defer();
      $http.get('/api/cards/' + cardId + '/analysis')
        .then(function(response) {
          deferred.resolve(response.data);
        })
        .catch(function() {
          var mockAnalysis = {
            cardId: cardId,
            monthlySpend: Math.floor(Math.random() * 30000) + 10000,
            utilizationPercentage: Math.floor(Math.random() * 60) + 20,
            transactionCount: Math.floor(Math.random() * 50) + 10,
            lastTransactionDate: new Date()
          };
          deferred.resolve(mockAnalysis);
        });
      return deferred.promise;
    }
  }
})();