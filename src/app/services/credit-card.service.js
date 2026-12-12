(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getAllCards = function() {
      return $http.get(API_BASE + '/cards').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
    this.getCardById = function(cardId) {
      return $http.get(API_BASE + '/cards/' + cardId).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  CreditCardService.$inject = ['$http', '$q'];
})();