(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CardService', 'SpendAnalysisService', function($scope, $routeParams, $location, CardService, SpendAnalysisService) {
      var vm = this;
      vm.card = null;
      vm.spendTrends = [];
      vm.loading = true;
      vm.error = null;
      var cardId = $routeParams.cardId;
      vm.goBack = function() {
        $location.path('/cards');
      };
      function loadCardDetails() {
        vm.loading = true;
        CardService.getCardById(cardId)
          .then(function(card) {
            vm.card = card;
            return SpendAnalysisService.getCardTrends(cardId);
          })
          .then(function(trends) {
            vm.spendTrends = trends.monthlyData || [];
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.loading = false;
          });
      }
      loadCardDetails();
    }]);
})();