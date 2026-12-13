(function() {
'use strict';
angular.module('transactionManagement')
.directive('trendChart', function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<div class="trend-chart-container"><canvas id="trendChart"></canvas></div>',
link: function(scope, element, attrs) {
var chart = null;
scope.$watch('data', function(newData) {
if (newData && newData.length > 0) {
var ctx = element.find('canvas')[0].getContext('2d');
if (chart) {
chart.destroy();
}
var labels = newData.map(function(item) { return item.month; });
var values = newData.map(function(item) { return item.totalSpend; });
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend Trend',
data: values,
backgroundColor: 'rgba(75, 192, 192, 0.2)',
borderColor: 'rgba(75, 192, 192, 1)',
borderWidth: 2,
fill: true
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
scales: {
yAxes: [{
ticks: {
beginAtZero: true,
callback: function(value) {
return '$' + value.toFixed(2);
}
}
}]
}
}
});
}
});
scope.$on('$destroy', function() {
if (chart) {
chart.destroy();
}
});
}
};
});
})();