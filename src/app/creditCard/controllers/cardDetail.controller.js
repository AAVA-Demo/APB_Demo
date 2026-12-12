(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('cardDetailController', ['cardManagementService', '$routeParams', '$scope', function(cardManagementService, $routeParams, $scope) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId;
      vm.init = function() {
        cardManagementService.selectCard(vm.cardId).then(function(card) {
          vm.card = card;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();