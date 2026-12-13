(function() {
  'use strict';
  angular.module('cardManagement')
    .factory('CardDataFactory', ['$http', '$q', 'API_ENDPOINT', CardDataFactory]);
  function CardDataFactory($http, $q, API_ENDPOINT) {
    var factory = {
      fetchCards: fetchCards,
      fetchCardSpendSummary: fetchCardSpendSummary
    };
    return factory;
    function fetchCards() {
      return $http.get(API_ENDPOINT + '/api/creditcards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
    function fetchCardSpendSummary(cardId) {
      return $http.get(API_ENDPOINT + '/api/creditcards/' + cardId + '/spend-summary')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();