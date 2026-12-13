(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('SpendingAnalyticsController',['SpendingAnalyticsService','$scope','$routeParams',function(SpendingAnalyticsService,$scope,$routeParams){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.cardId=$routeParams.cardId||null;
vm.period='12months';
vm.categoryChartData=null;
vm.trendChartData=null;
vm.loadAnalytics=function(){
vm.loading=true;
SpendingAnalyticsService.getSpendingAnalytics(vm.cardId,vm.period).then(function(data){
vm.analytics=data;
vm.prepareCategoryChart();
vm.prepareTrendChart();
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load spending analytics';
vm.loading=false;
$scope.$apply();
});
};
vm.prepareCategoryChart=function(){
var labels=vm.analytics.currentPeriod.categoryBreakdown.map(function(cat){return cat.category;});
var data=vm.analytics.currentPeriod.categoryBreakdown.map(function(cat){return cat.amount;});
vm.categoryChartData={
labels:labels,
datasets:[{
label:'Spending by Category',
data:data,
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
};
};
vm.prepareTrendChart=function(){
var labels=vm.analytics.trends.map(function(trend){return trend.month;});
var data=vm.analytics.trends.map(function(trend){return trend.totalAmount;});
vm.trendChartData={
labels:labels,
datasets:[{
label:'Monthly Spend',
data:data,
borderColor:'#36A2EB',
fill:false
}]
};
};
vm.loadAnalytics();
}]);
})();