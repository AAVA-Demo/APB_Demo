(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['CreditCardAPIService', 'UserProfileService', '$q', function(CreditCardAPIService, UserProfileService, $q) {
      this.loadAllCards = function() {
        return UserProfileService.getUserId()
          .then(function(userId) {
            return CreditCardAPIService.fetchUserCards(userId);
          });
      };
    }]);