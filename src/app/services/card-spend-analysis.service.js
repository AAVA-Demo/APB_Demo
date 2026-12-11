(function() {
  'use strict';
  angular.module('creditCardApp').service('CardSpendAnalysisService', CardSpendAnalysisService);
  CardSpendAnalysisService.$inject = ['$http', '$q'];
  function CardSpendAnalysisService($http, $q) {
    var service = { getSpendSummary: getSpendSummary };
    var API_BASE = '/api';
    return service;
    function getSpendSummary(cardId) {
      var deferred = $q.defer();
      $http.get(API_BASE + '/cards/' + cardId + '/spending').then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    }
  }
})();