(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .service('CreditCardDataService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      this.getCards = function() {
        return $http.get('/api/cards', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();