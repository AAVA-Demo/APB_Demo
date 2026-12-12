(function() {
  'use strict';
  angular.module('creditCard.management').controller('CardSelectionController', ['$scope', 'CardDataService', function($scope, CardDataService) {
    const vm = this;
    vm.filterText = '';
    vm.filteredCards = [];
    vm.applyFilter = function() {
      if (!vm.filterText) {
        vm.filteredCards = $scope.$parent.vm.cards;
      } else {
        vm.filteredCards = $scope.$parent.vm.cards.filter(function(card) {
          return card.cardName.toLowerCase().includes(vm.filterText.toLowerCase()) ||
                 card.cardType.toLowerCase().includes(vm.filterText.toLowerCase());
        });
      }
    };
  }]);
})();