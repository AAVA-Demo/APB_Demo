(function() {
  'use strict';
  angular.module('cardManagement').controller('CardDetailController', ['$scope', '$routeParams', 'CardManagementService', function($scope, $routeParams, CardManagementService) {
    const vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    const cardId = $routeParams.cardId;
    CardManagementService.getCardById(cardId).then(function(card) {
      vm.card = card;
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load card details';
      vm.loading = false;
    });
  }]);
})();