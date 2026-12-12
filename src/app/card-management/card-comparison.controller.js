(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardComparisonController', ['$scope', 'UserProfileService', 'CardDataService', 'AuthenticationService', function($scope, UserProfileService, CardDataService, AuthenticationService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        AuthenticationService.authenticateUser()
          .then(function(authData) {
            vm.user = authData.user;
            return UserProfileService.getUserCards(vm.user.userId);
          })
          .then(function(profile) {
            vm.cards = profile.cards;
            vm.selectedCards = profile.cards.slice(0, 2);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards for comparison';
            vm.loading = false;
          });
      };
      vm.toggleCardSelection = function(card) {
        var index = vm.selectedCards.findIndex(function(c) { return c.cardId === card.cardId; });
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          if (vm.selectedCards.length < 3) {
            vm.selectedCards.push(card);
          }
        }
      };
      vm.isSelected = function(card) {
        return vm.selectedCards.some(function(c) { return c.cardId === card.cardId; });
      };
      vm.init();
    }]);
})();