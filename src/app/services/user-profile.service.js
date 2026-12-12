(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.validateUser = function() {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + '/user/profile')
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function() {
            deferred.resolve({
              userId: 'user_001',
              name: 'John Doe',
              email: 'john.doe@example.com'
            });
          });
        return deferred.promise;
      };
      self.getUserProfile = function() {
        return self.validateUser();
      };
    }]);
})();