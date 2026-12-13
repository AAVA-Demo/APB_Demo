(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardDetailController', ['$scope', '$routeParams', '$location', 'cardManagementService', 'transactionService', 'notificationService', function($scope, $routeParams, $location, cardManagementService, transactionService, notificationService) {
      var vm = this;
      vm.card = null;
      vm.spending = null;
      vm.transactions = [];
      vm.loading = true;
      vm.cardId = $routeParams.cardId;
      
      vm.init = function() {
        vm.loadCardDetail();
      };
      
      vm.loadCardDetail = function() {
        vm.loading = true;
        cardManagementService.getCardById(vm.cardId)
          .then(function(card) {
            vm.card = card;
            return transactionService.getCardSpending(vm.cardId);
          })
          .then(function(spending) {
            vm.spending = spending;
            return transactionService.getCardTransactions(vm.cardId);
          })
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            notificationService.showError('Failed to load card details');
            vm.loading = false;
          });
      };
      
      vm.goBack = function() {
        $location.path('/cards');
      };
      
      vm.init();
    }]);
})();