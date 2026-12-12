(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['CardDataService', 'UserProfileService', 'SpendAnalysisService', '$q', function(CardDataService, UserProfileService, SpendAnalysisService, $q) {
    this.getUserCards = function() {
      return UserProfileService.getUserId().then(function(userId) {
        return CardDataService.getCardsByUserId(userId);
      }).catch(function(error) {
        return $q.reject(error);
      });
    };
  }]);
  CardManagementService.$inject = ['CardDataService', 'UserProfileService', 'SpendAnalysisService', '$q'];
})();