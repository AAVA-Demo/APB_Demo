(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsEngineService','$filter',function($scope,AnalyticsEngineService,$filter){
var vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=[];
vm.trendData=[];
vm.cardData=[];
vm.dateRange={start:null,end:null};
var today=new Date();
vm.dateRange.end=$filter('date')(today,'yyyy-MM-dd');
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-3);
vm.dateRange.start=$filter('date')(startDate,'yyyy-MM-dd');
function loadAnalytics(){
vm.loading=true;
AnalyticsEngineService.getSpendingInsights(vm.dateRange.start,vm.dateRange.end).then(function(insights){
vm.categoryData=insights.categoryData;
vm.trendData=insights.trendData;
vm.cardData=insights.cardData;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
loadAnalytics();
vm.filterByDateRange=function(){
loadAnalytics();
};
vm.setDateRange=function(months){
var end=new Date();
var start=new Date();
start.setMonth(start.getMonth()-months);
vm.dateRange.start=$filter('date')(start,'yyyy-MM-dd');
vm.dateRange.end=$filter('date')(end,'yyyy-MM-dd');
loadAnalytics();
};
}]);
})();