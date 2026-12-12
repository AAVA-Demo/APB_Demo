(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardService', 'CardModel', function($scope, $routeParams, CardService, CardModel) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId;
      vm.init = function() {
        CardService.getCardDetails(vm.cardId).then(function(response) {
          vm.card = new CardModel(response);
          $scope.card = vm.card;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();