(function() {
  'use strict';
  angular.module('creditCard.dashboard').factory('CreditCardDataFactory', ['$http', '$q', function($http, $q) {
    return {
      fetchCreditCards: function() {
        return $http.get('/api/creditcards').then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching credit cards:', error);
          return $q.reject(error);
        });
      }
    };
  }]);
})();