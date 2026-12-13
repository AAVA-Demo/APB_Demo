(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardManagementController', ['$scope', '$routeParams', 'CardService', 'SpendAnalysisService', function($scope, $routeParams, CardService, SpendAnalysisService) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardAnalysis = null;
      vm.filters = {
        cardType: '',
        sortBy: 'cardNumber'
      };
      vm.init = function() {
        CardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            $scope.cards = cards;
            vm.loading = false;
            if ($routeParams.cardId) {
              vm.selectCard($routeParams.cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards. Please try again.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(cardId) {
        vm.selectedCard = vm.cards.find(function(c) { return c.cardId === cardId; });
        if (vm.selectedCard) {
          SpendAnalysisService.getCardSpendAnalysis(cardId)
            .then(function(analysis) {
              vm.selectedCardAnalysis = analysis;
              $scope.selectedCardAnalysis = analysis;
            })
            .catch(function(error) {
              console.error('Failed to load spend analysis:', error);
            });
        }
      };
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
      };
      vm.maskCardNumber = function(cardNumber) {
        if (!cardNumber) return '****';
        return '****' + cardNumber.slice(-4);
      };
      vm.filterCards = function(card) {
        if (!vm.filters.cardType) return true;
        return card.cardType === vm.filters.cardType;
      };
      vm.init();
    }]);
})();