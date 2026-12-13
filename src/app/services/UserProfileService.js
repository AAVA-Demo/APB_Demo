(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      this.getProfile = function(userId) {
        return $q.resolve({
          userId: userId,
          linkedCards: ['card1', 'card2', 'card3', 'card4', 'card5']
        });
      };
    }]);
})();