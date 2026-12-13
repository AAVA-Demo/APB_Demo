(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileFactory', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
      return {
        getUserProfile: function(userId) {
          return $http.get(API_CONFIG.baseUrl + '/users/' + userId + '/profile', {
            timeout: API_CONFIG.timeout
          }).then(function(response) {
            return response.data;
          });
        }
      };
    }]);
})();