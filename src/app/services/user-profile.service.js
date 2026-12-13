angular.module('creditCardApp')
  .service('UserProfileService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
    this.getUserProfile = function() {
      return $http.get(API_BASE_URL + '/api/user/profile')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching user profile:', error);
          return $q.reject(error);
        });
    };
  }]);