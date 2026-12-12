(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .service('CardDataService', ['$http', '$q', 'AuthService', 'API_CONFIG', function($http, $q, AuthService, API_CONFIG) {
      const self = this;
      self.getAllCards = function() {
        return $http.get(API_CONFIG.baseUrl + '/user/cards/summary')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject('Failed to fetch card data: ' + (error.data ? error.data.message : 'Unknown error'));
          });
      };
      self.getCardById = function(cardId) {
        return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject('Failed to fetch card details: ' + (error.data ? error.data.message : 'Unknown error'));
          });
      };
    }]);
})();