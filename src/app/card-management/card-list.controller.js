(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardListController', ['$scope', 'CardManagementService', function($scope, CardManagementService) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      CardManagementService.getUserCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    }]);
})();