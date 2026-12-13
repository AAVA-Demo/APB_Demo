(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardComparisonController', ['$scope', '$stateParams', 'CardManagementService', 'CardComparisonService', 'toastr', CardComparisonController]);
  function CardComparisonController($scope, $stateParams, CardManagementService, CardComparisonService, toastr) {
    const vm = this;
    vm.comparisonData = null;
    vm.loading = true;
    vm.init = function() {
      CardManagementService.getAllCards().then(function(cards) {
        if (cards.length < 2) {
          toastr.warning('You need at least 2 cards to compare');
          vm.loading = false;
          return;
        }
        vm.comparisonData = CardComparisonService.compareCards(cards);
        vm.loading = false;
      }).catch(function(error) {
        toastr.error('Failed to load comparison data');
        vm.loading = false;
      });
    };
    vm.init();
  }
})();