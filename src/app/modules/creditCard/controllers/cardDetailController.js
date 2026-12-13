(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardDetailController', ['$scope', '$routeParams', 'cardDataService', 'transactionService', function($scope, $routeParams, cardDataService, transactionService) {
    var vm = this;
    vm.card = null;
    vm.spending = null;
    vm.loading = true;
    var cardId = $routeParams.cardId;
    cardDataService.getCardById(cardId).then(function(card) {
      vm.card = card;
      return transactionService.getCardSpending(cardId);
    }).then(function(spending) {
      vm.spending = spending;
      vm.loading = false;
    }).catch(function() {
      vm.loading = false;
    });
  }]);
})();