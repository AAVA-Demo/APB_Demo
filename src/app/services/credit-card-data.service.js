(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
      this.getAllCardsData = function(userId) {
        return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/cards/summary', {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        });
      };
    }]);
})();