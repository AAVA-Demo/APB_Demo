(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardDataFactory', ['$http', '$q', CreditCardDataFactory]);
  function CreditCardDataFactory($http, $q) {
    var factory = {
      getAllCards: getAllCards
    };
    return factory;
    function getAllCards() {
      return $http.get('/api/cards')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching cards:', error);
          return $q.reject(error);
        });
    }
  }
})();