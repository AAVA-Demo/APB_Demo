(function() {
'use strict';
angular.module('creditCardApp').directive('chartDirective', [function() {
return {
restrict: 'A',
scope: {
chartType: '@',
chartData: '='
},
link: function(scope, element) {
var chart = null;
function renderChart() {
if (chart) chart.destroy();
if (!scope.chartData) return;
var ctx = element[0].getContext('2d');
var config = {
type: scope.chartType || 'bar',
data: scope.chartData,
options: {
responsive: true,
maintainAspectRatio: true,
plugins: {
legend: { display: true, position: 'top' },
tooltip: { enabled: true }
}
}
};
chart = new Chart(ctx, config);
}
scope.$watch('chartData', function(newVal) {
if (newVal) renderChart();
}, true);
scope.$on('$destroy', function() {
if (chart) chart.destroy();
});
}
};
}]);
})();