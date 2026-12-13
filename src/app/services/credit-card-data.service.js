(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCardDataService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getAllCardSummaries = function() {
      return $http.get(API_BASE + '/cards/summary').then(function(response) {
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
})();