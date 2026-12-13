(function() {
  'use strict';
  angular.module('app.cards').controller('CardListController', ['$scope', '$location', 'CreditCardService', function($scope, $location, CreditCardService) {
    var vm = this;
    vm.loading = true;
    vm.cards = [];
    vm.error = null;
    vm.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
    CreditCardService.getAll().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
      $scope.$apply();
    }).catch(function(err) {
      vm.error = 'Failed to load cards';
      vm.loading = false;
      $scope.$apply();
    });
  }]);
})();