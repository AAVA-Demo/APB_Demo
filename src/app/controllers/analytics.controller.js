angular.module('creditCardApp').controller('analyticsController', ['$scope', 'aggregationService', 'authService', '$timeout', function($scope, aggregationService, authService, $timeout) {
  $scope.analytics = {monthlyTrends:[],categoryBreakdown:[],categories:[]};
  var trendChart = null;
  var pieChart = null;
  var userId = authService.getUserId();
  var startTime = Date.now();
  aggregationService.getSpendingAnalytics(userId, 12).then(function(data) {
    $scope.analytics = data;
    $timeout(function() {
      var trendCtx = document.getElementById('monthlyTrendChart');
      if (trendCtx && data.monthlyTrends.length > 0) {
        if (trendChart) trendChart.destroy();
        trendChart = new Chart(trendCtx.getContext('2d'), {
          type: 'line',
          data: {
            labels: data.monthlyTrends.map(function(m) { return m.month; }),
            datasets: [{
              label: 'Monthly Spending',
              data: data.monthlyTrends.map(function(m) { return m.totalSpend; }),
              borderColor: 'rgba(46, 204, 113, 1)',
              backgroundColor: 'rgba(46, 204, 113, 0.2)',
              fill: true,
              tension: 0.4
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {mode: 'index', intersect: false},
            plugins: {tooltip: {enabled: true}}
          }
        });
      }
      var pieCtx = document.getElementById('categoryPieChart');
      if (pieCtx && data.categoryBreakdown.length > 0) {
        if (pieChart) pieChart.destroy();
        var colors = ['#3498db','#e74c3c','#2ecc71','#f39c12','#9b59b6','#1abc9c','#34495e','#e67e22','#95a5a6'];
        pieChart = new Chart(pieCtx.getContext('2d'), {
          type: 'pie',
          data: {
            labels: data.categoryBreakdown.map(function(c) { return c.category; }),
            datasets: [{
              data: data.categoryBreakdown.map(function(c) { return c.amount; }),
              backgroundColor: colors.slice(0, data.categoryBreakdown.length)
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {position: 'bottom'},
              tooltip: {enabled: true}
            }
          }
        });
      }
      var elapsed = Date.now() - startTime;
      console.log('Analytics rendered in ' + elapsed + 'ms');
    }, 100);
  }, function(error) {
    console.error('Error loading analytics:', error);
  });
}]);