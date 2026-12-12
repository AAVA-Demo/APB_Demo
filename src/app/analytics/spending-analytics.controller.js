angular.module('creditCardApp').controller('SpendingAnalyticsController', ['AnalyticsService', 'CategoryFactory', '$scope', function(AnalyticsService, CategoryFactory, $scope) {
  var vm = this;
  vm.analytics = null;
  vm.loading = true;
  vm.error = null;
  vm.categories = ['All'].concat(CategoryFactory.getCategories());
  vm.selectedCategory = 'All';
  vm.dateRange = {
    start: new Date(new Date().setMonth(new Date().getMonth() - 12)).toISOString().split('T')[0],
    end: new Date().toISOString().split('T')[0]
  };

  vm.loadAnalytics = function() {
    vm.loading = true;
    AnalyticsService.getSpendingAnalytics(vm.dateRange.start, vm.dateRange.end, vm.selectedCategory).then(function(data) {
      vm.analytics = data;
      vm.loading = false;
      vm.error = null;
    }).catch(function(err) {
      vm.error = 'Failed to load analytics data. Please try again.';
      vm.loading = false;
    });
  };

  vm.getCategoryMetadata = function(categoryName) {
    return CategoryFactory.getCategoryMetadata(categoryName);
  };

  vm.loadAnalytics();
}]);