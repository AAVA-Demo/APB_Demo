(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardDetailsController', ['$scope', '$routeParams', 'CardDataService', function($scope, $routeParams, CardDataService) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        var cardId = $routeParams.cardId;
        CardDataService.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details';
            vm.loading = false;
          });
      };
      vm.init();
    }]);
})();