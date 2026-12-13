(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardRepositoryFactory', 'AuthService', 'CardComparisonService', function($scope, $location, CardRepositoryFactory, AuthService, CardComparisonService) {
      const vm = this;
      vm.cards = [];
      vm.comparison = null;
      vm.loading = true;
      vm.error = null;
      const loadCards = function() {
        vm.loading = true;
        vm.error = null;
        const userId = AuthService.getCurrentUser().userId;
        CardRepositoryFactory.getUserCards(userId)
          .then(function(cards) {
            vm.cards = cards;
            return CardComparisonService.compareCards(cards);
          })
          .then(function(comparison) {
            vm.comparison = comparison;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
            console.error('Card list load error:', error);
          });
      };
      loadCards();
      vm.viewCardDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.getUtilizationClass = function(rate) {
        if (rate >= 80) return 'danger';
        if (rate >= 50) return 'warning';
        return 'success';
      };
    }]);
})();