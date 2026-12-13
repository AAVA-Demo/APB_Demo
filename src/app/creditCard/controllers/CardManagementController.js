(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardManagementController', ['$scope', '$routeParams', '$location', '$filter', 'userProfileService', 'cardDataService', function($scope, $routeParams, $location, $filter, userProfileService, cardDataService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.searchText = '';
    vm.cardId = $routeParams.cardId;
    function loadCards() {
      vm.loading = true;
      userProfileService.getUserProfile().then(function(profile) {
        return cardDataService.getCardsByIds(profile.cardIds);
      }).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    }
    function loadCardDetails(cardId) {
      vm.loading = true;
      cardDataService.getCardDetails(cardId).then(function(details) {
        vm.selectedCard = details;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    }
    if (vm.cardId) {
      loadCardDetails(vm.cardId);
    } else {
      loadCards();
    }
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.backToList = function() {
      $location.path('/cards');
    };
    vm.filterCards = function() {
      if (!vm.searchText) return vm.cards;
      return $filter('filter')(vm.cards, vm.searchText);
    };
  }]);
})();