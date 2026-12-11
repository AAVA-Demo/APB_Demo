(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardListController', ['$scope', '$location', 'CardDataService', 'CardSelectionService', function($scope, $location, CardDataService, CardSelectionService) {
      const vm = this;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      vm.currentPage = 1;
      vm.pageSize = 10;
      vm.totalCount = 0;
      function loadCards() {
        vm.loading = true;
        vm.error = null;
        CardDataService.getAllCards(vm.currentPage, vm.pageSize).then(function(response) {
          vm.cards = response.cards || [];
          vm.totalCount = response.totalCount || 0;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
          console.error('Card list load error:', error);
        });
      }
      vm.selectCard = function(cardId) {
        CardSelectionService.selectCard(cardId);
        $location.path('/cards/' + cardId);
      };
      vm.loadMore = function() {
        vm.currentPage++;
        loadCards();
      };
      loadCards();
    }]);
})();