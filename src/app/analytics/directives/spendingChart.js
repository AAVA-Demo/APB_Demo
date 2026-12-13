(function() {
'use strict';
angular.module('ccAnalyticsModule').directive('spendingChart', function() {
return {
restrict: 'E',
scope: {
config: '=',
onClick: '&'
},
template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
link: function(scope, element) {
scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
scope.$watch('config', function(newConfig) {
if (newConfig && newConfig.chartType) {
const canvas = element.find('canvas')[0];
const ctx = canvas.getContext('2d');
if (scope.chartInstance) {
scope.chartInstance.destroy();
}
scope.chartInstance = new Chart(ctx, {
type: newConfig.chartType,
data: {
labels: newConfig.labels,
datasets: newConfig.datasets
},
options: newConfig.options || {}
});
if (scope.onClick) {
canvas.onclick = function(evt) {
const activePoints = scope.chartInstance.getElementsAtEvent(evt);
if (activePoints.length > 0) {
const clickedIndex = activePoints[0]._index;
const clickedLabel = newConfig.labels[clickedIndex];
scope.onClick({category: clickedLabel});
scope.$apply();
}
};
}
}
}, true);
scope.$on('$destroy', function() {
if (scope.chartInstance) {
scope.chartInstance.destroy();
}
});
}
};
});
})();