(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardListController', ['$scope', '$location', 'CardManagementService', function($scope, $location, CardManagementService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.loadCards = function() {
      CardManagementService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    };
    vm.viewCardDetails = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.loadCards();
  }]);
})();