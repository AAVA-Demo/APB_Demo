(function() {
'use strict';
angular.module('transactionManagement')
.directive('cardSpendChart', function() {
return {
restrict: 'E',
scope: {
data: '='
},
template: '<div class="card-spend-chart-container"><canvas id="cardSpendChart"></canvas></div>',
link: function(scope, element, attrs) {
var chart = null;
scope.$watch('data', function(newData) {
if (newData && newData.length > 0) {
var ctx = element.find('canvas')[0].getContext('2d');
if (chart) {
chart.destroy();
}
var labels = newData.map(function(item) { return item.cardName; });
var values = newData.map(function(item) { return item.totalSpend; });
chart = new Chart(ctx, {
type: 'bar',
data: {
labels: labels,
datasets: [{
label: 'Total Spend',
data: values,
backgroundColor: 'rgba(54, 162, 235, 0.6)',
borderColor: 'rgba(54, 162, 235, 1)',
borderWidth: 1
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