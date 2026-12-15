(function() {
  'use strict';
  angular.module('creditCard.trends')
    .controller('TrendsController', ['$scope', 'TrendsApiService', 'TimeSeriesProcessor', function($scope, TrendsApiService, TimeSeriesProcessor) {
      var vm = this;
      vm.trendsData = null;
      vm.filteredData = null;
      vm.selectedCardId = null;
      vm.loading = true;
      vm.userId = 'user123';
      vm.init = function() {
        vm.loadTrends();
      };
      vm.loadTrends = function() {
        vm.loading = true;
        TrendsApiService.getMonthlyTrends(vm.userId, 12).then(function(data) {
          vm.trendsData = data;
          vm.filteredData = data;
          vm.loading = false;
        }).catch(function(error) {
          console.error('Failed to load trends:', error);
          vm.loading = false;
        });
      };
      vm.filterByCard = function(cardId) {
        if (!vm.trendsData) return;
        vm.selectedCardId = cardId;
        if (!cardId) {
          vm.filteredData = vm.trendsData;
        } else {
          vm.filteredData = TimeSeriesProcessor.filterData(vm.trendsData, cardId);
        }
      };
      vm.clearFilter = function() {
        vm.selectedCardId = null;
        vm.filteredData = vm.trendsData;
      };
      vm.init();
    }]);
})();