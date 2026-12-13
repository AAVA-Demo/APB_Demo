(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['$scope','$filter','AnalyticsService'];
function AnalyticsController($scope,$filter,AnalyticsService){
var vm=this;
vm.analyticsData={};
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.dateRange={from:null,to:null};
vm.applyFilter=applyFilter;
vm.clearFilter=clearFilter;
activate();
function activate(){
var today=new Date();
var sixMonthsAgo=new Date();
sixMonthsAgo.setMonth(today.getMonth()-6);
vm.dateRange.from=sixMonthsAgo.toISOString().slice(0,10);
vm.dateRange.to=today.toISOString().slice(0,10);
loadAnalytics();
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data){
vm.analyticsData=data;
vm.categorySpending=data.categorySpending||[];
vm.monthlyTrends=data.monthlyTrends||[];
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
function applyFilter(){
if(vm.selectedCategory){
vm.categorySpending=$filter('filter')(vm.analyticsData.categorySpending,{category:vm.selectedCategory});
}else{
vm.categorySpending=vm.analyticsData.categorySpending||[];
}
}
function clearFilter(){
vm.selectedCategory=null;
vm.categorySpending=vm.analyticsData.categorySpending||[];
}
}
})();