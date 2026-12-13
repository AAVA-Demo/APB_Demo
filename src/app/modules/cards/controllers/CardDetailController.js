(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CardRepositoryFactory', 'CardTransactionService', function($scope, $routeParams, $location, CardRepositoryFactory, CardTransactionService) {
      const vm = this;
      vm.card = null;
      vm.spending = null;
      vm.loading = true;
      vm.error = null;
      const cardId = $routeParams.cardId;
      const loadCardDetail = function() {
        vm.loading = true;
        vm.error = null;
        CardRepositoryFactory.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            return CardTransactionService.getCardSpending(cardId);
          })
          .then(function(spending) {
            vm.spending = spending;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.loading = false;
            console.error('Card detail load error:', error);
          });
      };
      loadCardDetail();
      vm.goBack = function() {
        $location.path('/cards');
      };
    }]);
})();