(function() {
  'use strict';
  angular.module('creditCardModule')
    .service('userProfileService', ['authService', function(authService) {
      this.getCurrentUserId = function() {
        return authService.getCurrentUserId();
      };
    }]);
})();