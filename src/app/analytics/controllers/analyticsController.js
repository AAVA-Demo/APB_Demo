(function(){
'use strict';
angular.module('creditCardApp').controller('analyticsController',['$scope','categoryAggregationService',function($scope,categoryAggregationService){
$scope.categoryChartData=null;
$scope.trendChartData=null;
$scope.categorySpendSummary=[];
$scope.error=null;
categoryAggregationService.getCategorySpendSummary().then(function(summary){
$scope.categorySpendSummary=summary;
const labels=summary.map(function(cat){return cat.category;});
const data=summary.map(function(cat){return cat.totalSpend;});
const colors=['#e74c3c','#3498db','#2ecc71','#f39c12','#9b59b6','#1abc9c','#34495e','#e67e22','#95a5a6'];
$scope.categoryChartData={labels:labels,datasets:[{data:data,backgroundColor:colors}]};
}).catch(function(err){
$scope.error='Failed to load category data';
});
categoryAggregationService.getMonthlyTrends().then(function(trends){
const labels=trends.map(function(t){return t.month;});
const data=trends.map(function(t){return t.totalSpend;});
$scope.trendChartData={labels:labels,datasets:[{label:'Monthly Spend',data:data,backgroundColor:'#3498db'}]};
}).catch(function(err){
$scope.error='Failed to load trend data';
});
}]);
})();