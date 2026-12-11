(function() {
  'use strict';
  angular.module('cardManagementModule').controller('cardDetailController', ['cardService', '$routeParams', '$scope', function(cardService, $routeParams, $scope) {
    var vm = this;
    vm.cardDetail = null;
    vm.spendAnalysis = null;
    vm.loading = true;
    vm.error = null;
    var cardId = $routeParams.cardId;
    cardService.getCardDetails(cardId).then(function(card) {
      vm.cardDetail = card;
      return cardService.getCardSpendAnalysis(cardId);
    }).then(function(analysis) {
      vm.spendAnalysis = analysis;
      vm.loading = false;
      $scope.$apply();
    }, function(err) {
      vm.error = 'Failed to load card details';
      vm.loading = false;
      $scope.$apply();
    });
  }]);
})();