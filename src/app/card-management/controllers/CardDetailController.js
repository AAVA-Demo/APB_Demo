(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardDetailController', ['CardSelectionService', 'SpendAnalysisService', 'CardRepositoryFactory', '$scope', '$routeParams', '$location', CardDetailController]);
  function CardDetailController(CardSelectionService, SpendAnalysisService, CardRepositoryFactory, $scope, $routeParams, $location) {
    var vm = this;
    vm.card = null;
    vm.summary = null;
    vm.loading = true;
    vm.error = null;
    vm.chartData = null;
    vm.goBack = function() {
      $location.path('/cards');
    };
    function loadCardDetails() {
      vm.loading = true;
      var cardId = $routeParams.cardId;
      vm.card = CardRepositoryFactory.getCardById(cardId);
      if (!vm.card) {
        vm.error = 'Card not found';
        vm.loading = false;
        return;
      }
      CardRepositoryFactory.fetchCardTransactions(cardId).then(function(transactions) {
        vm.summary = SpendAnalysisService.analyzeSpendTrends(transactions);
        vm.chartData = {
          labels: vm.summary.monthlyTrends.map(function(t) { return t.month; }),
          datasets: [{
            label: 'Monthly Spend',
            data: vm.summary.monthlyTrends.map(function(t) { return t.totalSpend; }),
            borderColor: '#007bff',
            backgroundColor: 'rgba(0, 123, 255, 0.1)',
            fill: true
          }]
        };
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load card transactions.';
        vm.loading = false;
      });
    }
    loadCardDetails();
  }
})();