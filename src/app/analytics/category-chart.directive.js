angular.module('transactionAnalytics').directive('categoryChart', [function() {
return {
restrict: 'E',
scope: {data: '='},
template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
link: function(scope, element) {
const ctx = element.find('canvas')[0].getContext('2d');
let chart = null;
scope.$watch('data', function(newData) {
if (!newData || newData.length === 0) return;
const labels = newData.map(d => d.category);
const values = newData.map(d => d.totalAmount);
const colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
if (chart) chart.destroy();
chart = new Chart(ctx, {
type: 'pie',
data: {
labels: labels,
datasets: [{
data: values,
backgroundColor: colors
}]
},
options: {
responsive: true,
legend: {position: 'bottom'}
}
});
}, true);
}
};
}]);