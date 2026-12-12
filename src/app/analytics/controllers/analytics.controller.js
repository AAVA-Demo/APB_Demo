(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['SpendingAnalyticsService','ChartConfigFactory','$scope',function(SpendingAnalyticsService,ChartConfigFactory,$scope){
const vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.period='12 months';
vm.trendChartData={};
vm.categoryChartData={};
function loadAnalytics(){
vm.loading=true;
SpendingAnalyticsService.getAnalyticsData(vm.period).then(data=>{
vm.analyticsData=data;
vm.trendChartData={
labels:data.monthlyTrends.months,
data:[data.monthlyTrends.spendData],
series:['Monthly Spend'],
options:ChartConfigFactory.getLineChartConfig().options
};
vm.categoryChartData={
labels:data.categoryBreakdown.map(c=>c.category),
data:data.categoryBreakdown.map(c=>c.amount),
options:ChartConfigFactory.getPieChartConfig().options
};
vm.loading=false;
}).catch(error=>{
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
vm.changePeriod=function(newPeriod){
vm.period=newPeriod;
loadAnalytics();
};
loadAnalytics();
$scope.$watch('vm.period',function(newVal,oldVal){
if(newVal!==oldVal){
loadAnalytics();
}
});
}]);
})();