(function() {
  'use strict';
  angular.module('cardManagement').controller('CardListController', ['$scope', '$location', 'CardManagementService', function($scope, $location, CardManagementService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    CardManagementService.getUserCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load credit cards';
      vm.loading = false;
    });
  }]);
})();