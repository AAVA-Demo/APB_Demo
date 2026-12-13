(function() {
'use strict';
angular.module('spendingAnalytics')
.service('ChartService', [function() {
this.renderPieChart = function(canvasId, data) {
var ctx = document.getElementById(canvasId).getContext('2d');
var labels = data.map(function(item) { return item.category; });
var values = data.map(function(item) { return item.totalAmount; });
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
return new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: values,
backgroundColor: colors,
borderWidth: 1
}]
},
options: {
responsive: true,
maintainAspectRatio: true,
legend: {
position: 'right'
},
onClick: function(event, elements) {
if (elements.length > 0) {
var index = elements[0]._index;
console.log('Clicked category:', labels[index]);
}
}
}
});
};
this.renderBarChart = function(canvasId, data) {
var ctx = document.getElementById(canvasId).getContext('2d');
var labels = data.map(function(item) { return item.category; });
var values = data.map(function(item) { return item.totalAmount; });
return new Chart(ctx, {
type: 'bar',
data: {
labels: labels,
datasets: [{
label: 'Spending by Category',
data: values,
backgroundColor: 'rgba(75, 192, 192, 0.6)',
borderColor: 'rgba(75, 192, 192, 1)',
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
};
}]);
})();