angular.module('creditCardApp').directive('chartDirective', ['$timeout', function($timeout) {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@',
chartId: '@'
},
template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
link: function(scope, element) {
var chartInstance = null;
scope.$watch('chartData', function(newData) {
if (newData && newData.length > 0) {
$timeout(function() {
var ctx = document.getElementById(scope.chartId);
if (!ctx) return;
if (chartInstance) {
chartInstance.destroy();
}
var chartConfig = {};
if (scope.chartType === 'pie') {
chartConfig = {
type: 'pie',
data: {
labels: newData.map(function(d) { return d.category; }),
datasets: [{
data: newData.map(function(d) { return d.amount; }),
backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options: {responsive: true, maintainAspectRatio: false}
};
} else if (scope.chartType === 'line') {
chartConfig = {
type: 'line',
data: {
labels: newData.map(function(d) { return d.month; }),
datasets: [{
label: 'Monthly Spend',
data: newData.map(function(d) { return d.totalSpend; }),
borderColor: '#36A2EB',
fill: false
}]
},
options: {responsive: true, maintainAspectRatio: false}
};
}
chartInstance = new Chart(ctx, chartConfig);
}, 100);
}
});
scope.$on('$destroy', function() {
if (chartInstance) {
chartInstance.destroy();
}
});
}
};
}]);