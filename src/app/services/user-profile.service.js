(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', 'API_ENDPOINTS', 'AuthService', function($http, API_ENDPOINTS, AuthService) {
      this.getUserCards = function() {
        return $http.get(API_ENDPOINTS.USER_CARDS)
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching user cards:', error);
            throw error;
          });
      };
      this.getUserProfile = function() {
        return $http.get(API_ENDPOINTS.BASE_URL + '/user/profile')
          .then(response => response.data)
          .catch(error => {
            console.error('Error fetching user profile:', error);
            throw error;
          });
      };
    }]);
})();