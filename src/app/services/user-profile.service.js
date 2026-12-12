(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      this.getUserProfile = function() {
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.userProfile)
          .then(response => response.data)
          .catch(error => {
            console.error('User profile fetch failed:', error);
            return $q.reject(error);
          });
      };
    }]);
})();