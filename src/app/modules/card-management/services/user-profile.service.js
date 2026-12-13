(function() {
  'use strict';
  angular.module('app.cardManagement')
    .factory('UserProfileService', ['$http', '$q', function($http, $q) {
      return {
        getUserProfile: function() {
          return $http.get('/api/user/profile')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Error fetching user profile:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();