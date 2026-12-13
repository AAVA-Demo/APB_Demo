(function() {
'use strict';
angular.module('spendingAnalytics')
.directive('categoryChart', ['ChartService', function(ChartService) {
return {
restrict: 'E',
scope: {
data: '=',
chartType: '@',
onCategoryClick: '&'
},
template: '<div class="category-chart-container"><canvas id="categoryChart"></canvas></div>',
link: function(scope, element, attrs) {
var chart = null;
var renderChart = function() {
if (scope.data && scope.data.length > 0) {
if (chart) {
chart.destroy();
}
if (scope.chartType === 'pie') {
chart = ChartService.renderPieChart('categoryChart', scope.data);
} else {
chart = ChartService.renderBarChart('categoryChart', scope.data);
}
element.find('canvas').on('click', function(event) {
var activePoints = chart.getElementsAtEvent(event);
if (activePoints.length > 0) {
var index = activePoints[0]._index;
var category = scope.data[index];
scope.onCategoryClick({ category: category });
scope.$apply();
}
});
}
};
scope.$watch('data', function(newData) {
if (newData) {
renderChart();
}
});
scope.$watch('chartType', function(newType) {
if (newType) {
renderChart();
}
});
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
}]);
})();