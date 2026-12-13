(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['CardManagementService', 'SpendAnalysisService', '$scope', function(CardManagementService, SpendAnalysisService, $scope) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.showModal = false;
      vm.init = function() {
        CardManagementService.getAllUserCards()
          .then(function(response) {
            vm.cards = response.data;
            const cardIds = vm.cards.map(c => c.cardId);
            return SpendAnalysisService.getCardWiseAnalysis(cardIds);
          })
          .then(function(analysisData) {
            vm.cards.forEach(card => {
              const analysis = analysisData.find(a => a.cardId === card.cardId);
              if (analysis) {
                card.monthlySpend = analysis.monthlySpend;
                card.transactionCount = analysis.transactionCount;
                card.topCategory = analysis.topCategory;
              }
              card.utilization = SpendAnalysisService.calculateUtilization(card);
            });
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card data';
            vm.loading = false;
          });
      };
      vm.showCardDetails = function(card) {
        vm.selectedCard = card;
        vm.showModal = true;
      };
      vm.closeModal = function() {
        vm.showModal = false;
        vm.selectedCard = null;
      };
      vm.toggleCardSelection = function(card) {
        const index = vm.selectedCards.indexOf(card);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.indexOf(card) > -1;
      };
      vm.formatCurrency = function(amount) {
        return '₹' + (amount || 0).toLocaleString('en-IN');
      };
      vm.getUtilizationClass = function(utilization) {
        if (utilization >= 75) return 'danger';
        if (utilization >= 50) return 'warning';
        return '';
      };
      vm.init();
    }]);
})();