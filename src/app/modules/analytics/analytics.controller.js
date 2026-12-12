(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['DataAggregationService','$scope',AnalyticsController]);
function AnalyticsController(DataAggregationService,$scope){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.chartLabels=[];
vm.chartData=[];
vm.chartColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.selectedCategory=null;
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
DataAggregationService.getCategorySpending().then(function(data){
vm.analyticsData=data;
vm.chartLabels=data.categoryBreakdown.map(function(item){return item.category;});
vm.chartData=data.categoryBreakdown.map(function(item){return item.totalAmount;});
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
};
vm.onChartClick=function(points,evt){
if(points&&points.length>0){
var index=points[0]._index;
vm.selectedCategory=vm.analyticsData.categoryBreakdown[index];
$scope.$apply();
}
};
vm.loadAnalytics();
}
})();