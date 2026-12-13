(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      var self = this;
      var mockProfile = {
        userId: 'U001',
        name: 'John Doe',
        email: 'john.doe@example.com',
        linkedCards: ['C001', 'C002', 'C003']
      };
      self.fetchProfile = function() {
        return $q(function(resolve) {
          setTimeout(function() {
            resolve(mockProfile);
          }, 100);
        });
      };
    }]);
})();