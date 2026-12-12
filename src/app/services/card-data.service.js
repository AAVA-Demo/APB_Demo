(function() {
  'use strict';
  angular.module('creditCardApp').service('CardDataService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getCardsByUserId = function(userId) {
      return $http.get(API_BASE + '/users/' + userId + '/cards').then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  CardDataService.$inject = ['$http', '$q'];
})();