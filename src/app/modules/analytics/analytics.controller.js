(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['$scope','AnalyticsService','CategoryService',function($scope,AnalyticsService,CategoryService){
var vm=this;
vm.loading=true;
vm.error=null;
$scope.categoryData=[];
$scope.monthlyTrends=[];
$scope.chartConfig=null;
$scope.trendChartConfig=null;
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
var now=new Date();
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(now.getMonth()-6);
AnalyticsService.getCategoryWiseSpending({from:sixMonthsAgo,to:now}).then(function(catData){
$scope.categoryData=catData;
$scope.chartConfig={type:'pie',data:{labels:catData.map(function(c){return c.category;}),datasets:[{data:catData.map(function(c){return c.totalAmount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}};
return AnalyticsService.getMonthlyTrends(6);
}).then(function(trends){
$scope.monthlyTrends=trends;
$scope.trendChartConfig={type:'line',data:{labels:trends.map(function(t){return t.month+' '+t.year;}),datasets:[{label:'Monthly Spend',data:trends.map(function(t){return t.totalSpend;}),borderColor:'#36A2EB',fill:false}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
vm.loading=false;
},function(err){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
};
vm.loadAnalytics();
}]);
})();