(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardManagementController', ['$scope', 'userProfileService', 'creditCardService', function($scope, userProfileService, creditCardService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.sortOption = 'lastUsedDate';
    vm.init = function() {
      userProfileService.getUserProfile().then(profile => {
        return creditCardService.getCards(profile.userId);
      }).then(cards => {
        vm.cards = cards;
        vm.loading = false;
        $scope.$apply();
      }).catch(err => {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.setSortOption = function(option) {
      vm.sortOption = option;
    };
    vm.init();
  }]);
})();