(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('categoryBreakdown', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="category-breakdown"><div ng-repeat="cat in data track by cat.category" class="category-item"><div><strong>{{cat.category}}</strong><div class="category-bar" ng-style="{width: cat.percentage + \'%\'}"></div></div><div class="text-right">₹{{cat.totalAmount | number}} ({{cat.percentage}}%)</div></div></div>',
        link: function(scope) {
          scope.$watch('data', function(newData) {
            if (newData) {
              scope.data = newData.sort(function(a, b) { return b.totalAmount - a.totalAmount; });
            }
          });
        }
      };
    }]);
})();