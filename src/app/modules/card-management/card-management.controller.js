(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['$scope', '$location', '$routeParams', 'CardManagementService', function($scope, $location, $routeParams, CardManagementService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCard = null;
      vm.searchTerm = '';
      vm.filterType = '';
      function init() {
        if ($routeParams.cardId) {
          loadCardDetail($routeParams.cardId);
        } else {
          loadAllCards();
        }
      }
      function loadAllCards() {
        CardManagementService.getAllUserCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            $scope.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      }
      function loadCardDetail(cardId) {
        CardManagementService.getCardById(cardId)
          .then(function(card) {
            vm.selectedCard = card;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.loading = false;
          });
      }
      vm.selectCard = function(card) {
        $location.path('/card-management/' + card.cardId);
      };
      vm.backToList = function() {
        $location.path('/card-management');
      };
      vm.applyFilter = function() {
        vm.filteredCards = vm.cards.filter(function(card) {
          var matchesSearch = !vm.searchTerm || 
            card.cardNumber.includes(vm.searchTerm) || 
            card.cardType.toLowerCase().includes(vm.searchTerm.toLowerCase()) ||
            card.bankName.toLowerCase().includes(vm.searchTerm.toLowerCase());
          var matchesType = !vm.filterType || card.cardType === vm.filterType;
          return matchesSearch && matchesType;
        });
      };
      $scope.$watch(function() { return vm.searchTerm; }, function() {
        vm.applyFilter();
      });
      $scope.$watch(function() { return vm.filterType; }, function() {
        vm.applyFilter();
      });
      init();
    }]);
})();