(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['cardManagementService', '$routeParams', '$scope', '$location', function(cardManagementService, $routeParams, $scope, $location) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.goBack = goBack;

      activate();

      function activate() {
        var cardId = $routeParams.cardId;
        cardManagementService.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            $scope.card = card;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Error loading card details:', error);
            vm.loading = false;
          });
      }

      function goBack() {
        $location.path('/cards');
      }
    }]);
})();