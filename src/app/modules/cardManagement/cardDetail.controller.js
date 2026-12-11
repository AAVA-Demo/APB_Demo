(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardDataService', function($scope, $routeParams, CardDataService) {
      const vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      CardDataService.getCardById(cardId).then(function(card) {
        vm.card = card;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
        console.error('Card detail load error:', error);
      });
    }]);
})();