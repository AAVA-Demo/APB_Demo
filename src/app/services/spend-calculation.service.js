(function() {
  'use strict';
  angular.module('creditCardApp').service('SpendCalculationService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = this;
    service.getCardSpendAnalysis = function(cardId) {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '/' + cardId + '/spend-analysis')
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