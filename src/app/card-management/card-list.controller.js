(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardListController', ['$scope', 'CardDetailsService', function($scope, CardDetailsService) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      CardDetailsService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
    }]);
})();