(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('cardListController', ['$scope', '$location', 'userProfileService', 'cardRepositoryFactory', 'authService', function($scope, $location, userProfileService, cardRepositoryFactory, authService) {
      var vm = this;
      vm.loading = true;
      vm.cards = [];
      vm.filteredCards = [];
      vm.filterCriteria = {cardType: '', status: ''};
      vm.init = function() {
        var userId = authService.getUserId();
        userProfileService.getUserCards(userId)
          .then(function(cardIds) {
            return cardRepositoryFactory.fetchCardDetails(cardIds);
          })
          .then(function(cards) {
            vm.cards = cards;
            vm.filteredCards = cards;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function() {
            vm.loading = false;
            vm.error = 'Failed to load cards';
            $scope.$apply();
          });
      };
      vm.applyFilter = function() {
        vm.filteredCards = vm.cards.filter(function(card) {
          var typeMatch = !vm.filterCriteria.cardType || card.cardType === vm.filterCriteria.cardType;
          var statusMatch = !vm.filterCriteria.status || card.status === vm.filterCriteria.status;
          return typeMatch && statusMatch;
        });
      };
      vm.viewCardDetail = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.init();
    }]);
})();