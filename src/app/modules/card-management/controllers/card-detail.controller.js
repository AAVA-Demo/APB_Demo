(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardManagementService', function($scope, $routeParams, CardManagementService) {
      var vm = this;
      vm.cardId = $routeParams.cardId;
      vm.card = null;
      vm.spendSummary = null;
      vm.isLoading = true;
      function init() {
        vm.isLoading = true;
        CardManagementService.getCardDetails(vm.cardId)
          .then(function(data) {
            vm.card = data.card;
            vm.spendSummary = data.spendSummary;
            vm.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load card details:', error);
            vm.isLoading = false;
          });
      }
      init();
    }]);
})();