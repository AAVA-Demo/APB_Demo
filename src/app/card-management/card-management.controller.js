(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$location', 'CardService', 'CardAnalyticsService', function($scope, $location, CardService, CardAnalyticsService) {
      var vm = this;
      vm.cards = [];
      vm.spendSummaries = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCards = [];
      
      function init() {
        loadCards();
      }
      
      function loadCards() {
        CardService.getUserCards().then(function(cards) {
          vm.cards = cards;
          var cardIds = cards.map(function(c) { return c.cardId; });
          return CardAnalyticsService.getCardSpendSummaries(cardIds);
        }).then(function(summaries) {
          vm.spendSummaries = summaries;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load card data';
          vm.loading = false;
        });
      }
      
      vm.viewCardDetails = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      
      vm.getSpendSummary = function(cardId) {
        return vm.spendSummaries.find(function(s) { return s.cardId === cardId; });
      };
      
      vm.toggleCardSelection = function(cardId) {
        var idx = vm.selectedCards.indexOf(cardId);
        if (idx > -1) {
          vm.selectedCards.splice(idx, 1);
        } else {
          vm.selectedCards.push(cardId);
        }
      };
      
      vm.isCardSelected = function(cardId) {
        return vm.selectedCards.indexOf(cardId) > -1;
      };
      
      init();
    }]);