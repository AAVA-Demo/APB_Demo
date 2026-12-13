(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CardManagementService', function($scope, $routeParams, $location, CardManagementService) {
    var vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    vm.loadCardDetails = function() {
      var cardId = $routeParams.cardId;
      CardManagementService.getCardById(cardId).then(function(card) {
        if (card) {
          vm.card = card;
        } else {
          vm.error = 'Card not found';
        }
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    };
    vm.goBack = function() {
      $location.path('/cards');
    };
    vm.loadCardDetails();
  }]);
})();