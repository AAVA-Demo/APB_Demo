(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['$http', '$q', function($http, $q) {
      const API_BASE = '/api';
      this.getCards = function() {
        return $http.get(API_BASE + '/cards')
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching cards:', error);
            return $q.reject(error);
          });
      };
      this.getCardById = function(cardId) {
        return $http.get(API_BASE + '/cards/' + cardId)
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching card:', error);
            return $q.reject(error);
          });
      };
    }]);
})();