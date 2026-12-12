(function() {
'use strict';
angular.module('analyticsModule').directive('chartDirective', [function() {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@'
},
template: '<canvas id="{{canvasId}}"></canvas>',
link: function(scope, element, attrs) {
scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
var canvas = element.find('canvas')[0];
var chartInstance = null;
scope.$watch('chartData', function(newData) {
if (newData && newData.type) {
if (chartInstance) {
chartInstance.destroy();
}
var ctx = canvas.getContext('2d');
chartInstance = new Chart(ctx, {
type: newData.type,
data: newData.data,
options: newData.options
});
}
}, true);
scope.$on('$destroy', function() {
if (chartInstance) {
chartInstance.destroy();
}
});
}
};
}]);
})();