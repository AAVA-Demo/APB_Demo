(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileFactory', ['$resource', function($resource) {
    return $resource('/api/user/profile', {}, {
      getUserProfile: {
        method: 'GET',
        cache: true
      }
    });
  }]);
})();