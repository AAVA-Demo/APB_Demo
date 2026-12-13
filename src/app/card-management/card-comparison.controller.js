(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardComparisonController', ['$scope', '$routeParams', '$location', 'CreditCardDataFactory', 'CardComparisonService', function($scope, $routeParams, $location, CreditCardDataFactory, CardComparisonService) {
      const vm = this;
      vm.comparisonData = null;
      vm.loading = true;
      vm.error = null;
      vm.loadComparison = function() {
        const cardIds = $routeParams.cardIds ? $routeParams.cardIds.split(',') : [];
        if (cardIds.length < 2) {
          vm.error = 'Please select at least 2 cards to compare';
          vm.loading = false;
          return;
        }
        vm.loading = true;
        CreditCardDataFactory.fetchMultipleCards(cardIds)
          .then(cards => {
            vm.comparisonData = CardComparisonService.compareCards(cards);
            vm.loading = false;
            $scope.$apply();
          })
          .catch(error => {
            vm.error = 'Failed to load card comparison data.';
            vm.loading = false;
            console.error('Comparison load error:', error);
            $scope.$apply();
          });
      };
      vm.goBack = function() {
        $location.path('/card-management');
      };
      vm.loadComparison();
    }]);
})();