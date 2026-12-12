(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDetailsService', ['$http', '$q', function($http, $q) {
      var service = this;
      service.getAllCards = function() {
        return $http.get('/api/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      service.getCardDetails = function(cardId) {
        return $http.get('/api/cards/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();