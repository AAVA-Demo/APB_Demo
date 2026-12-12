(function() {
  'use strict';
  angular.module('creditCardApp').service('UserProfileService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getUserId = function() {
      return $http.get(API_BASE + '/user/profile').then(function(response) {
        return response.data.userId;
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  UserProfileService.$inject = ['$http', '$q'];
})();