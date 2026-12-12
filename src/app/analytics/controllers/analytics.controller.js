(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['AnalyticsService','$scope','$filter'];
function AnalyticsController(AnalyticsService,$scope,$filter){
const vm=this;
vm.monthlyTrends=[];
vm.cardSpends=[];
vm.categorySpends=[];
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:getDefaultStartDate(),endDate:new Date().toISOString().split('T')[0]};
vm.refreshAnalytics=refreshAnalytics;
function getDefaultStartDate(){
const date=new Date();
date.setMonth(date.getMonth()-6);
return date.toISOString().split('T')[0];
}
function loadAnalytics(){
vm.loading=true;
AnalyticsService.getSpendingInsights(vm.dateRange).then(function(data){
vm.monthlyTrends=data.monthlyTrends;
vm.cardSpends=data.cardSpends;
vm.categorySpends=data.categorySpends;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
function refreshAnalytics(){
loadAnalytics();
}
loadAnalytics();
}
})();