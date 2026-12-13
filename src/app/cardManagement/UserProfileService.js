(function() {
  'use strict';
  angular.module('cardManagement').service('UserProfileService', ['$http', '$q', 'API_ENDPOINT', function($http, $q, API_ENDPOINT) {
    this.getUserProfile = function() {
      return $http.get(API_ENDPOINT + '/user/profile').then(function(response) {
        return response.data;
      });
    };
  }]);
})();