(function() {
  'use strict';
  angular.module('dashboard.module').factory('creditCardDataFactory', CreditCardDataFactory);
  CreditCardDataFactory.$inject = ['$http', '$q', 'authService'];
  function CreditCardDataFactory($http, $q, authService) {
    return {
      getCreditCardData: getCreditCardData
    };
    function getCreditCardData() {
      var token = authService.getToken();
      return $http({
        method: 'GET',
        url: '/api/credit-cards/summary',
        headers: {'Authorization': 'Bearer ' + token}
      }).then(function(response) {
        return response.data;
      }).catch(function(err) {
        return $q.reject(err);
      });
    }
  }
})();