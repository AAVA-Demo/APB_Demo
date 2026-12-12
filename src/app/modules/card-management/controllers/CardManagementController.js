(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', ['CardRepositoryService', 'CardSpendAnalysisService', 'NotificationService', '$scope', CardManagementController]);
  function CardManagementController(CardRepositoryService, CardSpendAnalysisService, NotificationService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.spendSummary = null;
    vm.isLoading = true;
    vm.isLoadingSpend = false;
    vm.init = function() {
      CardRepositoryService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.isLoading = false;
        })
        .catch(function(error) {
          vm.isLoading = false;
          NotificationService.showError('Failed to load credit cards');
        });
    };
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      vm.isLoadingSpend = true;
      CardSpendAnalysisService.getSpendSummary(card.cardId)
        .then(function(summary) {
          vm.spendSummary = summary;
          vm.isLoadingSpend = false;
        })
        .catch(function(error) {
          vm.isLoadingSpend = false;
          NotificationService.showError('Failed to load spend analysis');
        });
    };
    vm.closeDetails = function() {
      vm.selectedCard = null;
      vm.spendSummary = null;
    };
    vm.init();
  }
})();