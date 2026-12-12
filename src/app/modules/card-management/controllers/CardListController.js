(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$routeParams', '$location', 'CardManagementService', 'CardFilterFactory', 'CreditCardDataService', function($scope, $routeParams, $location, CardManagementService, CardFilterFactory, CreditCardDataService) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filterCriteria = {
        issuer: 'All',
        cardType: 'All'
      };
      vm.issuers = [];
      vm.cardTypes = [];
      vm.init = function() {
        if ($routeParams.cardId) {
          vm.loadCardDetail($routeParams.cardId);
        } else {
          vm.loadCards();
        }
      };
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.loadUserCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.issuers = CardFilterFactory.getUniqueIssuers(cards);
            vm.cardTypes = CardFilterFactory.getUniqueCardTypes(cards);
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards. Please try again.';
            vm.loading = false;
            console.error('Card loading error:', error);
            $scope.$apply();
          });
      };
      vm.loadCardDetail = function(cardId) {
        vm.loading = true;
        vm.error = null;
        CreditCardDataService.fetchCardById(cardId)
          .then(function(card) {
            vm.selectedCard = card;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.loading = false;
            console.error('Card detail error:', error);
            $scope.$apply();
          });
      };
      vm.applyFilters = function() {
        var filtered = vm.cards;
        filtered = CardFilterFactory.filterByIssuer(filtered, vm.filterCriteria.issuer);
        filtered = CardFilterFactory.filterByCardType(filtered, vm.filterCriteria.cardType);
        vm.filteredCards = filtered;
      };
      vm.selectCard = function(card) {
        $location.path('/cards/' + card.cardId);
      };
      vm.backToList = function() {
        $location.path('/cards');
      };
      vm.init();
    }]);
})();