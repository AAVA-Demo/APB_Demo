(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionAnalysisService', ['$http', '$q', TransactionAnalysisService]);
  function TransactionAnalysisService($http, $q) {
    var service = {
      getCardSpend: getCardSpend
    };
    return service;
    function getCardSpend(cardId) {
      return $http.get('/api/cards/' + cardId + '/analysis')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching card analysis:', error);
          return $q.reject(error);
        });
    }
  }
})();