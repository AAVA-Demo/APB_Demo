(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('CreditCardDataFactory', ['$http', '$q', 'API_ENDPOINT', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q, API_ENDPOINT) {
    var factory = {
      fetchAllCards: fetchAllCards
    };
    return factory;
    function fetchAllCards() {
      return $http.get(API_ENDPOINT + '/api/creditcards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          return $q.reject(error);
        });
    }
  }
})();