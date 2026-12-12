(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardListController', ['CardDataService', '$scope', function(CardDataService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      CardDataService.getAllUserCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();