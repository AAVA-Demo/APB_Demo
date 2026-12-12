(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('categoryController', ['analyticsService', '$scope', function(analyticsService, $scope) {
      var vm = this;
      vm.categoryData = [];
      vm.loading = true;
      vm.error = null;
      vm.init = function() {
        analyticsService.getCategoryBreakdown().then(function(breakdown) {
          vm.categoryData = breakdown;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load category data';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();