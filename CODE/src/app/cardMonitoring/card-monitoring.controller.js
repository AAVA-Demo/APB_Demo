(function() {
  'use strict';
  angular.module('app.cardMonitoring').controller('CardMonitoringController', ['CardManagementService', 'CardRepositoryFactory', 'TransactionProcessingFactory', 'UserProfileService', function(CardManagementService, CardRepositoryFactory, TransactionProcessingFactory, UserProfileService) {
    var vm = this;
    vm.cards = [];
    vm.cardAnalyses = [];
    vm.cardComparison = null;
    vm.isLoading = true;
    vm.error = null;
    UserProfileService.getUserCards().then(function(cardAssociations) {
      return CardRepositoryFactory.getCards();
    }).then(function(cards) {
      vm.cards = cards;
      var promises = cards.map(function(card) {
        return TransactionProcessingFactory.getCardTransactions(card.cardId).then(function(transactions) {
          return CardManagementService.analyzeCardSpending(card.cardId, transactions);
        });
      });
      return Promise.all(promises);
    }).then(function(analyses) {
      vm.cardAnalyses = analyses;
      vm.cardComparison = CardManagementService.compareCards(analyses);
      vm.isLoading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load card monitoring data';
      vm.isLoading = false;
    });
  }]);
})();