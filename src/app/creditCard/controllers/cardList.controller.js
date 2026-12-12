(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('cardListController', ['cardManagementService', '$scope', '$location', function(cardManagementService, $scope, $location) {
      var vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        cardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
      };
      vm.selectCard = function(cardId) {
        cardManagementService.selectCard(cardId).then(function() {
          $location.path('/cards/' + cardId);
        });
      };
      vm.init();
    }]);
})();