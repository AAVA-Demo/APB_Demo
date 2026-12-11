(function() {
  'use strict';
  angular.module('portfolio.module').factory('creditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q', 'authService'];
  function CreditCardDataFactory($http, $q, authService) {
    return {
      getCreditCards: getCreditCards
    };
    function getCreditCards() {
      var token = authService.getToken();
      return $http({
        method: 'GET',
        url: '/api/credit-cards',
        headers: {'Authorization': 'Bearer ' + token}
      }).then(function(response) {
        return response.data;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
  }
})();