(function() {
  'use strict';
  angular.module('creditCardApp').service('userProfileService', ['$http', '$q', function($http, $q) {
    const API_BASE = '/api';
    this.getUserProfile = function() {
      return $http.get(`${API_BASE}/user/profile`).then(response => response.data).catch(err => {
        console.error('Error fetching user profile:', err);
        return $q.reject(err);
      });
    };
  }]);
})();