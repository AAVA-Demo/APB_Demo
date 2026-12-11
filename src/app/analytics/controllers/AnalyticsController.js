(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',AnalyticsController);
AnalyticsController.$inject=['$scope','AnalyticsEngineService','DataAggregationService','AuthService'];
function AnalyticsController($scope,AnalyticsEngineService,DataAggregationService,AuthService){
const vm=this;
vm.analyticsData=null;
vm.filters={startDate:getDefaultStartDate(),endDate:getDefaultEndDate(),selectedCardIds:[],selectedCategories:[]};
vm.categoryChartData=null;
vm.monthlyChartData=null;
vm.cardWiseChartData=null;
vm.loading=true;
vm.error=null;
vm.applyFilters=applyFilters;
vm.clearFilters=clearFilters;
init();
function init(){
AuthService.validateSession().then(function(){
return loadAnalytics();
},function(error){
vm.error='Session expired. Please login again.';
vm.loading=false;
});
}
function loadAnalytics(){
vm.loading=true;
vm.error=null;
AnalyticsEngineService.getAnalyticsData(vm.filters).then(function(data){
vm.analyticsData=data;
prepareCategoryChart(data.categorySpending);
prepareMonthlyChart(data.monthlyTrends);
prepareCardWiseChart(data.cardWiseSpend);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
function prepareCategoryChart(categorySpending){
vm.categoryChartData={labels:categorySpending.map(function(c){return c.category;}),data:categorySpending.map(function(c){return c.totalAmount;}),colors:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']};
}
function prepareMonthlyChart(monthlyTrends){
vm.monthlyChartData={labels:monthlyTrends.map(function(m){return m.month+'/'+m.year;}),data:monthlyTrends.map(function(m){return m.totalSpend;})};
}
function prepareCardWiseChart(cardWiseSpend){
vm.cardWiseChartData={labels:cardWiseSpend.map(function(c){return c.cardName;}),data:cardWiseSpend.map(function(c){return c.totalSpend;})};
}
function applyFilters(){
loadAnalytics();
}
function clearFilters(){
vm.filters={startDate:getDefaultStartDate(),endDate:getDefaultEndDate(),selectedCardIds:[],selectedCategories:[]};
loadAnalytics();
}
function getDefaultStartDate(){
const date=new Date();
date.setMonth(date.getMonth()-1);
return date.toISOString().split('T')[0];
}
function getDefaultEndDate(){
return new Date().toISOString().split('T')[0];
}
}
})();