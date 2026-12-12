(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardDetailsController', ['CardDataService', 'CardAnalysisService', '$routeParams', '$scope', function(CardDataService, CardAnalysisService, $routeParams, $scope) {
    var vm = this;
    vm.card = null;
    vm.analysis = null;
    vm.loading = true;
    vm.error = null;
    vm.cardId = $routeParams.cardId;
    vm.init = function() {
      CardDataService.getCardById(vm.cardId).then(function(card) {
        vm.card = card;
        return CardAnalysisService.getCardSpendAnalysis(vm.cardId);
      }).then(function(analysis) {
        vm.analysis = analysis;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load card details. Please try again.';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();