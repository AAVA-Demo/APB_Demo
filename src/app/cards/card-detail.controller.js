(function() {
  'use strict';
  angular.module('app.cards').controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CardService', function($scope, $routeParams, $location, CardService) {
    const vm = this;
    vm.card = null;
    vm.loading = true;
    vm.error = null;
    vm.cardId = $routeParams.cardId;
    vm.goBack = function() {
      $location.path('/cards');
    };
    CardService.getCardDetails(vm.cardId).then(function(data) {
      vm.card = data;
      vm.loading = false;
    }, function(error) {
      vm.error = 'Failed to load card details. Please try again later.';
      vm.loading = false;
    });
  }]);
})();