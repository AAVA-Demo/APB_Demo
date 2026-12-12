(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['$http', '$q', 'CardRepositoryFactory', 'apiEndpoints', function($http, $q, CardRepositoryFactory, apiEndpoints) {
      this.getAllCards = function() {
        return CardRepositoryFactory.fetchCards();
      };
      this.getCardById = function(cardId) {
        return $http.get(apiEndpoints.cards + '/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching card:', error);
            return $q.reject(error);
          });
      };
    }]);
})();