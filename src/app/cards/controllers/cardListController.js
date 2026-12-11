(function() {
  'use strict';
  angular.module('cardManagementModule').controller('cardListController', ['cardService', 'cardSwitcher', '$scope', '$location', function(cardService, cardSwitcher, $scope, $location) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(cardId) {
      cardSwitcher.setActiveCard(cardId);
      $location.path('/cards/' + cardId);
    };
    cardService.getAllCards().then(function(data) {
      vm.cards = data;
      vm.loading = false;
      $scope.$apply();
    }, function(err) {
      vm.error = 'Failed to load cards';
      vm.loading = false;
      $scope.$apply();
    });
  }]);
})();