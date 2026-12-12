(function() {
  'use strict';
  angular.module('creditCardApp').service('UserProfileService', ['$http', function($http) {
    this.getProfile = function() {
      return $http.get('/api/user/profile').then(res => res.data).catch(() => ({
        userId: 'user123',
        ownedCardIds: ['c1', 'c2', 'c3']
      }));
    };
  }]);
})();