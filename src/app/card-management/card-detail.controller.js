(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardDetailController', ['CardService', '$routeParams', '$scope', '$location', function(CardService, $routeParams, $scope, $location) {
      const vm = this;
      vm.card = null;
      vm.spending = null;
      vm.loading = true;
      vm.goBack = goBack;
      init();
      function init() {
        const cardId = $routeParams.cardId;
        loadCardDetails(cardId);
      }
      function loadCardDetails(cardId) {
        vm.loading = true;
        CardService.getCardDetails(cardId)
          .then(function(data) {
            vm.card = data.card;
            vm.spending = data.spending;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
          });
      }
      function goBack() {
        $location.path('/cards');
      }
    }]);
})();