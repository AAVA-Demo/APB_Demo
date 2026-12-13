(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardListController', ['$scope', 'cardDataService', function($scope, cardDataService) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    cardDataService.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function() {
      vm.loading = false;
    });
  }]);
})();