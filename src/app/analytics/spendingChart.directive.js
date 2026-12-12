(function() {
    'use strict';
    angular.module('creditCardApp').directive('spendingChart', [function() {
        return {
            restrict: 'E',
            scope: {
                chartData: '<',
                chartType: '@'
            },
            template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
            link: function(scope, element, attrs) {
                scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
                let chartInstance = null;
                scope.$watch('chartData', function(newData) {
                    if (newData) {
                        renderChart(newData);
                    }
                });
                function renderChart(data) {
                    const canvas = element.find('canvas')[0];
                    if (!canvas) return;
                    const ctx = canvas.getContext('2d');
                    if (chartInstance) {
                        chartInstance.destroy();
                    }
                    if (scope.chartType === 'category') {
                        chartInstance = new Chart(ctx, {
                            type: 'pie',
                            data: {
                                labels: data.map(d => d.category),
                                datasets: [{
                                    data: data.map(d => d.amount),
                                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                                }]
                            },
                            options: {
                                responsive: true,
                                legend: {position: 'right'},
                                title: {display: true, text: 'Category-wise Spending'}
                            }
                        });
                    } else if (scope.chartType === 'monthly') {
                        chartInstance = new Chart(ctx, {
                            type: 'line',
                            data: {
                                labels: data.map(d => d.month),
                                datasets: [{
                                    label: 'Monthly Spend',
                                    data: data.map(d => d.totalSpend),
                                    borderColor: '#36A2EB',
                                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                                    fill: true
                                }]
                            },
                            options: {
                                responsive: true,
                                scales: {
                                    yAxes: [{ticks: {beginAtZero: true}}]
                                },
                                title: {display: true, text: 'Monthly Spend Trends'}
                            }
                        });
                    } else if (scope.chartType === 'cardwise') {
                        chartInstance = new Chart(ctx, {
                            type: 'bar',
                            data: {
                                labels: data.map(d => d.cardName),
                                datasets: [{
                                    label: 'Total Spend',
                                    data: data.map(d => d.totalSpend),
                                    backgroundColor: '#4BC0C0'
                                }]
                            },
                            options: {
                                responsive: true,
                                scales: {
                                    yAxes: [{ticks: {beginAtZero: true}}]
                                },
                                title: {display: true, text: 'Card-wise Spending'}
                            }
                        });
                    }
                }
                scope.$on('$destroy', function() {
                    if (chartInstance) {
                        chartInstance.destroy();
                    }
                });
            }
        };
    }]);
})();