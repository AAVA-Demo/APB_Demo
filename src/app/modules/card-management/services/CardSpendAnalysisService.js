(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardSpendAnalysisService', ['$http', '$q', CardSpendAnalysisService]);
  function CardSpendAnalysisService($http, $q) {
    var service = this;
    service.getSpendSummary = function(cardId) {
      return $http.get('/api/cards/' + cardId + '/spend')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching spend summary:', error);
          return $q.reject(error);
        });
    };
  }
})();