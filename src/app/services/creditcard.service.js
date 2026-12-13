(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const baseUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.creditCards;
      this.getAllCards = function() {
        return $http.get(baseUrl)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching credit cards:', error);
            return $q.reject(error);
          });
      };
      this.getCardById = function(cardId) {
        return $http.get(baseUrl + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card details:', error);
            return $q.reject(error);
          });
      };
    }]);
})();