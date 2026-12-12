(function() {
'use strict';
angular.module('creditCard.analytics')
.directive('chartDirective', function() {
return {
restrict: 'E',
scope: {
chartData: '=',
chartType: '@'
},
template: '<canvas id="myChart" width="400" height="200"></canvas>',
link: function(scope, element, attrs) {
var canvas = element.find('canvas')[0];
var ctx = canvas.getContext('2d');
var chart = null;
scope.$watch('chartData', function(newData) {
if (!newData || newData.length === 0) {
return;
}
if (chart) {
chart.destroy();
}
var labels = [];
var data = [];
var backgroundColor = [];
var colors = [
'rgba(255, 99, 132, 0.6)',
'rgba(54, 162, 235, 0.6)',
'rgba(255, 206, 86, 0.6)',
'rgba(75, 192, 192, 0.6)',
'rgba(153, 102, 255, 0.6)',
'rgba(255, 159, 64, 0.6)',
'rgba(199, 199, 199, 0.6)',
'rgba(83, 102, 255, 0.6)',
'rgba(255, 99, 255, 0.6)'
];
if (scope.chartType === 'pie') {
newData.forEach(function(item, index) {
labels.push(item.category);
data.push(item.totalAmount);
backgroundColor.push(colors[index % colors.length]);
});
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: data,
backgroundColor: backgroundColor
}]
},
options: {
responsive: true,
maintainAspectRatio: false
}
});
} else if (scope.chartType === 'line') {
newData.forEach(function(item) {
labels.push(item.month + ' ' + item.year);
data.push(item.totalSpend);
});
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: data,
backgroundColor: 'rgba(54, 162, 235, 0.2)',
borderColor: 'rgba(54, 162, 235, 1)',
borderWidth: 2,
fill: true
}]
},
options: {
responsive: true,
maintainAspectRatio: false,
scales: {
yAxes: [{
ticks: {
beginAtZero: true
}
}]
}
}
});
}
}, true);
}
};
});
})();