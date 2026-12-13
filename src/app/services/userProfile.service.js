(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$q', function($q) {
      this.getUserId = function() {
        return $q.resolve('user_123');
      };
      this.getUserProfile = function() {
        return $q.resolve({
          userId: 'user_123',
          name: 'John Doe',
          email: 'john.doe@example.com'
        });
      };
    }]);