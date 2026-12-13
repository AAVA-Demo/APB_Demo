(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
var vm=this;
vm.chartData={};
vm.categoryChartData={};
vm.monthlyChartData={};
vm.loading=true;
vm.userId='user123';
vm.dateRange={startDate:getDefaultStartDate(),endDate:new Date().toISOString().slice(0,10)};
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
AnalyticsService.getSpendingAnalytics(vm.userId,vm.dateRange).then(function(data){
vm.categoryChartData=transformCategoryData(data.categoryData);
vm.monthlyChartData=transformMonthlyData(data.monthlyData);
vm.loading=false;
});
};
function transformCategoryData(categoryData){
var labels=[];
var values=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
categoryData.forEach(function(cat){
labels.push(cat.category);
values.push(cat.totalAmount);
});
return{labels:labels,data:[values],colors:colors,series:['Spending']};
}
function transformMonthlyData(monthlyData){
var labels=[];
var values=[];
monthlyData.forEach(function(month){
labels.push(month.month);
values.push(month.totalSpend);
});
return{labels:labels,data:[values],series:['Monthly Spend']};
}
function getDefaultStartDate(){
var date=new Date();
date.setMonth(date.getMonth()-12);
return date.toISOString().slice(0,10);
}
vm.init();
}]);
})();