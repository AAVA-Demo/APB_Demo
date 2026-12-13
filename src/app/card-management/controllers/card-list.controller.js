(function() {
  'use strict';
  angular.module('creditCardManagement').controller('CardListController', ['$scope', '$location', 'CardDataService', 'AuthService', function($scope, $location, CardDataService, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      var userId = AuthService.getUserId();
      CardDataService.getAllCards(userId).then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.viewCardDetails = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    vm.init();
  }]);
})();