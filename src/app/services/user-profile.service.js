(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', UserProfileService]);
  function UserProfileService($http, $q) {
    var service = this;
    var mockProfile = {
      userId: 'u1',
      linkedCardIds: ['c1', 'c2', 'c3']
    };
    service.getUserProfile = function() {
      return $q(function(resolve, reject) {
        setTimeout(function() {
          resolve(angular.copy(mockProfile));
        }, 300);
      });
    };
  }
})();