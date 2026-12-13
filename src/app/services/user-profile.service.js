(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'AuthService', 'API_ENDPOINTS', function($http, $q, AuthService, API_ENDPOINTS) {
      var self = this;
      var cachedProfile = null;
      self.getUserProfile = function() {
        var deferred = $q.defer();
        if (cachedProfile) {
          deferred.resolve(cachedProfile);
          return deferred.promise;
        }
        var userId = AuthService.getUserId();
        if (!userId) {
          deferred.reject({ error: 'User not authenticated' });
          return deferred.promise;
        }
        $http.get(API_ENDPOINTS.USER_CARDS + '/' + userId + '/profile')
          .then(function(response) {
            cachedProfile = response.data;
            deferred.resolve(cachedProfile);
          })
          .catch(function(error) {
            cachedProfile = { userId: userId, name: 'Demo User' };
            deferred.resolve(cachedProfile);
          });
        return deferred.promise;
      };
    }]);
})();