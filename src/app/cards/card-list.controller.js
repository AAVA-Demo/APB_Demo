(function() {
  'use strict';
  angular.module('app.cards').controller('CardListController', ['$scope', '$location', 'CardService', function($scope, $location, CardService) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    CardService.getAllCards().then(function(data) {
      vm.cards = data;
      vm.loading = false;
    }, function(error) {
      vm.error = 'Failed to load credit cards. Please try again later.';
      vm.loading = false;
    });
  }]);
})();