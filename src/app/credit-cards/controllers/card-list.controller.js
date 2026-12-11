(function() {
  'use strict';
  angular.module('app.creditCards')
    .controller('CardListController', ['CardManagementService', '$scope', function(CardManagementService, $scope) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.loadCards = function() {
        vm.loading = true;
        CardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
      };
      vm.loadCards();
    }]);
})();