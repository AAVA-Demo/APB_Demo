(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardManagementController', ['CardManagementService', '$scope', '$routeParams', function(CardManagementService, $scope, $routeParams) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.comparisonMetrics = null;
      vm.loading = true;
      vm.error = null;
      if ($routeParams.cardId) {
        CardManagementService.getCardById($routeParams.cardId).then(function(card) {
          vm.selectedCard = card;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      } else {
        CardManagementService.loadUserCards().then(function(data) {
          vm.cards = data.cards;
          vm.comparisonMetrics = data.comparisonMetrics;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      }
    }]);
})();