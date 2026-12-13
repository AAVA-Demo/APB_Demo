(function() {
  'use strict';
  angular.module('creditCardApp').factory('userProfileService', ['$q', function($q) {
    const mockProfile = {
      userId: 'user-123',
      name: 'John Doe',
      email: 'john.doe@example.com'
    };
    return {
      getUserProfile: function() {
        return $q.resolve(angular.copy(mockProfile));
      }
    };
  }]);
})();