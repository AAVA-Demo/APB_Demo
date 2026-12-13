angular.module('creditCardApp.analytics')
  .directive('categoryBreakdown', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        onSelect: '&'
      },
      template: '<div ng-repeat="item in data" class="category-item" ng-click="selectCategory(item.category)" style="cursor: pointer;"><div class="row"><div class="col-xs-6">{{ item.category }}</div><div class="col-xs-6 text-right"><strong>₹{{ item.totalSpend | number:2 }}</strong> ({{ item.percentage }}%)</div></div><div class="category-bar" ng-style="{width: item.percentage + \'%\'}"></div></div>',
      link: function(scope, element, attrs) {
        scope.selectCategory = function(category) {
          scope.onSelect({ category: category });
        };
      }
    };
  }]);