(function() {
  'use strict';
  angular.module('creditCardManagementModule')
    .controller('CardDetailController', ['CardManagementService', '$routeParams', '$location', function(CardManagementService, $routeParams, $location) {
      var vm = this;
      vm.card = null;
      vm.spendAnalysis = null;
      vm.loading = true;
      vm.error = null;
      vm.loadCardDetails = function() {
        vm.loading = true;
        vm.error = null;
        var cardId = $routeParams.cardId;
        CardManagementService.getCardDetails(cardId)
          .then(function(card) {
            vm.card = card;
            return CardManagementService.getCardSpendAnalysis(cardId);
          })
          .then(function(analysis) {
            vm.spendAnalysis = analysis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Using mock data.';
            vm.loading = false;
            vm.card = {
              cardId: $routeParams.cardId,
              cardNumber: '**** **** **** 1234',
              cardType: 'VISA',
              cardHolderName: 'John Doe',
              creditLimit: 50000,
              availableCredit: 42000,
              outstandingAmount: 8000,
              status: 'ACTIVE',
              expiryDate: '12/25',
              monthlySpend: 5200
            };
            vm.spendAnalysis = {
              cardId: $routeParams.cardId,
              month: '2024-01',
              totalSpend: 5200,
              categoryBreakdown: [
                { category: 'Food & Dining', amount: 1500 },
                { category: 'Fuel', amount: 800 },
                { category: 'Shopping', amount: 2000 },
                { category: 'Entertainment', amount: 900 }
              ]
            };
          });
      };
      vm.goBack = function() {
        $location.path('/cards');
      };
      vm.loadCardDetails();
    }]);
})();