(function(){
'use strict';
angular.module('app.analytics').controller('AnalyticsController',['$scope','TransactionDataService','AnalyticsEngineService',function($scope,TransactionDataService,AnalyticsEngineService){
var vm=this;
vm.categoryBreakdown=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.categoryChartData=null;
vm.trendChartData=null;
vm.init=function(){
TransactionDataService.getTransactions('user-123',{}).then(function(transactions){
return AnalyticsEngineService.processTransactions(transactions);
}).then(function(analyticsData){
vm.categoryBreakdown=analyticsData.categoryBreakdown;
vm.monthlyTrends=analyticsData.monthlyTrends;
vm.prepareCategoryChart();
vm.prepareTrendChart();
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
};
vm.prepareCategoryChart=function(){
var labels=[];
var data=[];
var backgroundColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.categoryBreakdown.forEach(function(cat){
if(cat.totalAmount>0){
labels.push(cat.category);
data.push(cat.totalAmount);
}
});
vm.categoryChartData={labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:backgroundColors.slice(0,labels.length)}]};
};
vm.prepareTrendChart=function(){
var labels=[];
var data=[];
vm.monthlyTrends.forEach(function(trend){
labels.push(trend.month);
data.push(trend.totalSpend);
});
vm.trendChartData={labels:labels,datasets:[{label:'Monthly Spending',data:data,backgroundColor:'rgba(54,162,235,0.2)',borderColor:'rgba(54,162,235,1)',borderWidth:2,fill:true}]};
};
vm.init();
}]);
})();