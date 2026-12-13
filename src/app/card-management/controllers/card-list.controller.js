(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardListController', ['$scope', '$location', 'cardManagementService', 'cardFilterService', 'notificationService', function($scope, $location, cardManagementService, cardFilterService, notificationService) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.loading = true;
      vm.selectedCards = [];
      vm.filterOptions = {cardType: '', bankName: '', status: ''};
      
      vm.init = function() {
        vm.loadCards();
      };
      
      vm.loadCards = function() {
        vm.loading = true;
        cardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            notificationService.showError('Failed to load credit cards');
            vm.loading = false;
          });
      };
      
      vm.applyFilter = function() {
        vm.filteredCards = cardFilterService.filterCards(vm.cards, vm.filterOptions);
      };
      
      vm.viewCardDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      
      vm.toggleCardSelection = function(card) {
        var index = vm.selectedCards.indexOf(card.cardId);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card.cardId);
        }
      };
      
      vm.compareCards = function() {
        if (vm.selectedCards.length < 2) {
          notificationService.showWarning('Please select at least 2 cards to compare');
          return;
        }
        $location.path('/cards/compare').search({cardIds: vm.selectedCards.join(',')});
      };
      
      vm.init();
    }]);
})();