(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardDetailController', ['CardManagementService', '$routeParams', '$scope', function(CardManagementService, $routeParams, $scope) {
    var vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    var cardId = $routeParams.cardId;
    CardManagementService.getCardDetail(cardId).then(function(card) {
      vm.card = card;
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load card details. Please try again.';
      vm.loading = false;
    });
  }]);
})();