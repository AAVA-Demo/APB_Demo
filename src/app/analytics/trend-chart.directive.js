angular.module('transactionAnalytics').directive('trendChart', [function() {
return {
restrict: 'E',
scope: {data: '='},
template: '<canvas id="trendChart" width="400" height="300"></canvas>',
link: function(scope, element) {
const ctx = element.find('canvas')[0].getContext('2d');
let chart = null;
scope.$watch('data', function(newData) {
if (!newData || newData.length === 0) return;
const labels = newData.map(d => d.month);
const values = newData.map(d => d.totalSpend);
if (chart) chart.destroy();
chart = new Chart(ctx, {
type: 'line',
data: {
labels: labels,
datasets: [{
label: 'Monthly Spend',
data: values,
borderColor: '#36A2EB',
backgroundColor: 'rgba(54, 162, 235, 0.2)',
fill: true
}]
},
options: {
responsive: true,
scales: {
yAxes: [{
ticks: {beginAtZero: true}
}]
}
}
});
}, true);
}
};
}]);