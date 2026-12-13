(function() {
  'use strict';
  angular.module('creditCardManagement').controller('CardDetailsController', ['$scope', '$routeParams', 'CardDataService', function($scope, $routeParams, CardDataService) {
    var vm = this;
    vm.card = null;
    vm.spendSummary = null;
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      var cardId = $routeParams.cardId;
      CardDataService.getCardDetails(cardId).then(function(data) {
        vm.card = data.card;
        vm.spendSummary = data.spendSummary;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();