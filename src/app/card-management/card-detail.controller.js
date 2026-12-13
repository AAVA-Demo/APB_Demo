(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardDetailController', ['$scope', '$routeParams', '$location', 'CreditCardService', function($scope, $routeParams, $location, CreditCardService) {
      var vm = this;
      vm.card = null;
      vm.spendSummary = null;
      vm.loading = true;
      vm.error = null;
      var cardId = $routeParams.cardId;
      function init() {
        CreditCardService.getCardDetails(cardId).then(function(card) {
          vm.card = card;
          return CreditCardService.getCardSpendSummary(cardId);
        }).then(function(summary) {
          vm.spendSummary = summary;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load card details';
          vm.loading = false;
        });
      }
      vm.goBack = function() {
        $location.path('/cards');
      };
      init();
    }]);
})();