angular.module('analyticsModule').directive('categoryChart', [function() {
return {
restrict: 'A',
scope: {
chartData: '=',
onClick: '='
},
link: function(scope, element, attrs) {
let chartInstance = null;
function renderChart() {
if (chartInstance) {
chartInstance.destroy();
}
if (!scope.chartData || !scope.chartData.labels || scope.chartData.labels.length === 0) {
return;
}
const ctx = element[0].getContext('2d');
chartInstance = new Chart(ctx, {
type: 'pie',
data: scope.chartData,
options: {
responsive: true,
maintainAspectRatio: true,
legend: {
position: 'bottom'
},
onClick: function(event, elements) {
if (elements.length > 0 && scope.onClick) {
const index = elements[0]._index;
const category = scope.chartData.labels[index];
scope.onClick(category);
scope.$apply();
}
}
}
});
}
scope.$watch('chartData', function(newVal) {
if (newVal) {
renderChart();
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