(function() {
  'use strict';
  angular.module('cardManagementModule').controller('CardManagementController', ['$scope', '$q', 'CreditCardMgmtService', 'SpendAnalysisService', 'UserProfileService', 'AuthService', CardManagementController]);
  function CardManagementController($scope, $q, CreditCardMgmtService, SpendAnalysisService, UserProfileService, AuthService) {
    var vm = this;
    vm.creditCards = [];
    vm.cardSpendData = [];
    vm.selectedCards = [];
    vm.selectedTimePeriod = 'monthly';
    vm.comparisonMode = false;
    vm.isLoading = true;
    vm.error = null;
    vm.init = function() {
      var userId = AuthService.getUserId();
      if (!userId) {
        vm.error = 'User not authenticated';
        vm.isLoading = false;
        return;
      }
      UserProfileService.getUserCards(userId).then(function(cardIds) {
        var promises = cardIds.map(function(cardId) {
          return CreditCardMgmtService.getCardDetails(cardId).then(function(card) {
            return SpendAnalysisService.analyzeCardSpend(cardId, vm.selectedTimePeriod).then(function(spendData) {
              return { card: card, spendData: spendData };
            });
          });
        });
        return $q.all(promises);
      }).then(function(results) {
        vm.creditCards = results.map(function(r) { return r.card; });
        vm.cardSpendData = results.map(function(r) { return r.spendData; });
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load card management data: ' + err;
        vm.isLoading = false;
        $scope.$apply();
      });
    };
    vm.onCardSelect = function(cardId) {
      var index = vm.selectedCards.indexOf(cardId);
      if (index > -1) {
        vm.selectedCards.splice(index, 1);
      } else {
        if (vm.selectedCards.length >= 5) {
          alert('You can select up to 5 cards for comparison');
          return;
        }
        vm.selectedCards.push(cardId);
      }
      vm.comparisonMode = vm.selectedCards.length > 0;
    };
    vm.isCardSelected = function(cardId) {
      return vm.selectedCards.indexOf(cardId) > -1;
    };
    vm.onTimePeriodChange = function(period) {
      vm.selectedTimePeriod = period;
      vm.isLoading = true;
      var promises = vm.creditCards.map(function(card) {
        return SpendAnalysisService.analyzeCardSpend(card.cardId, period);
      });
      $q.all(promises).then(function(results) {
        vm.cardSpendData = results;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to update spend analysis: ' + err;
        vm.isLoading = false;
        $scope.$apply();
      });
    };
    vm.getCardSpend = function(cardId) {
      return vm.cardSpendData.find(function(s) { return s.cardId === cardId; });
    };
    vm.init();
  }
})();