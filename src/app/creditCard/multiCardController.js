(function() {
  'use strict';
  angular.module('creditCardModule').controller('MultiCardController', ['$scope', 'CardManagementService', function($scope, CardManagementService) {
    var vm = this;
    vm.cards = [];
    vm.filteredCards = [];
    vm.loading = true;
    vm.error = null;
    vm.sortBy = 'cardType';
    vm.sortReverse = false;
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      CardManagementService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.filteredCards = cards;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
        console.error('Card load error:', err);
      });
    }
    loadCards();
    vm.sortCards = function(field) {
      if (vm.sortBy === field) {
        vm.sortReverse = !vm.sortReverse;
      } else {
        vm.sortBy = field;
        vm.sortReverse = false;
      }
      vm.filteredCards = vm.cards.slice().sort(function(a, b) {
        var aVal = a[field];
        var bVal = b[field];
        if (typeof aVal === 'string') {
          aVal = aVal.toLowerCase();
          bVal = bVal.toLowerCase();
        }
        if (aVal < bVal) return vm.sortReverse ? 1 : -1;
        if (aVal > bVal) return vm.sortReverse ? -1 : 1;
        return 0;
      });
    };
    vm.retry = function() {
      loadCards();
    };
  }]);
})();