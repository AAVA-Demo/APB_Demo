(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      this.getUserProfile = function() {
        var mockProfile = {
          userId: AuthService.getUserId(),
          cardIds: ['card_001', 'card_002', 'card_003', 'card_004', 'card_005'],
          preferences: {}
        };
        return $q.resolve(mockProfile);
      };
    }]);
})();