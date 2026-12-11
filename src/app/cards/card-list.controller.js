(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardListController', ['CardManagementService', 'AuthService', '$scope', function(CardManagementService, AuthService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    var userId = AuthService.getUserId();
    CardManagementService.getUserCards(userId).then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load credit cards. Please try again.';
      vm.loading = false;
    });
  }]);
})();