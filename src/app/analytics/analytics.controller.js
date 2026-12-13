(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsController',['AnalyticsService','CategorizationService','$scope','$filter',function(AnalyticsService,CategorizationService,$scope,$filter){
var vm=this;
vm.analyticsData=null;
vm.isLoading=true;
vm.error=null;
vm.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-12)),end:new Date()};
vm.categoryChartData=null;
vm.monthlyChartData=null;
function loadAnalytics(){
vm.isLoading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.categoryChartData=prepareCategoryChartData(data.categorySpends);
vm.monthlyChartData=prepareMonthlyChartData(data.monthlyTrends);
vm.isLoading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics. Please try again.';
vm.isLoading=false;
$scope.$apply();
});
}
function prepareCategoryChartData(categorySpends){
return{labels:categorySpends.map(function(c){return c.category;}),data:categorySpends.map(function(c){return c.totalAmount;}),type:'pie'};
}
function prepareMonthlyChartData(monthlyTrends){
return{labels:monthlyTrends.map(function(m){return m.month;}),data:monthlyTrends.map(function(m){return m.totalSpend;}),type:'line'};
}
vm.updateDateRange=function(){
loadAnalytics();
};
loadAnalytics();
}]);
})();