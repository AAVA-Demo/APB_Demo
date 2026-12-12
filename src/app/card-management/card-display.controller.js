(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDisplayController', ['CardRepositoryFactory', '$routeParams', '$scope', '$location', function(CardRepositoryFactory, $routeParams, $scope, $location) {
      var vm = this;
      vm.card = null;
      vm.cardSpend = null;
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        var cardId = $routeParams.cardId;
        CardRepositoryFactory.getCardById({cardId: cardId}).$promise
          .then(function(card) {
            vm.card = card;
            return CardRepositoryFactory.getCardSpend({cardId: cardId}).$promise;
          })
          .then(function(spendData) {
            vm.cardSpend = spendData;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details.';
            vm.loading = false;
          });
      };
      vm.goBack = function() {
        $location.path('/cards');
      };
      vm.init();
    }]);
})();