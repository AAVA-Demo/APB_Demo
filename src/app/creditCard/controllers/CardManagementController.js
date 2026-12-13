(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardManagementController', ['$scope', 'UserProfileService', 'CreditCardDataService', function($scope, UserProfileService, CreditCardDataService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    function loadCards() {
      vm.loading = true;
      UserProfileService.getUserProfile().then(function(profile) {
        return CreditCardDataService.getCardsByIds(profile.cardIds);
      }).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    }
    loadCards();
  }]);
})();