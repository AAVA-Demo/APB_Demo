(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','$filter','DataAggregationService',function($scope,$filter,DataAggregationService){
var vm=this;
vm.categoryData=null;
vm.monthlyTrends=null;
vm.loading=true;
vm.error=null;
vm.dateRange={startDate:null,endDate:null};
vm.selectedView='category';
vm.chartData=null;
vm.chartType='pie';
vm.loadCategorySpending=function(){
vm.loading=true;
vm.error=null;
DataAggregationService.getCategorySpending(vm.dateRange).then(function(data){
vm.categoryData=data;
vm.prepareChartData();
vm.loading=false;
},function(error){
vm.error='Failed to load category spending data.';
vm.loading=false;
});
};
vm.loadMonthlyTrends=function(){
vm.loading=true;
vm.error=null;
DataAggregationService.getMonthlyTrends(12).then(function(data){
vm.monthlyTrends=data;
vm.prepareMonthlyChartData();
vm.loading=false;
},function(error){
vm.error='Failed to load monthly trends.';
vm.loading=false;
});
};
vm.prepareChartData=function(){
if(!vm.categoryData)return;
var labels=[];
var dataValues=[];
var backgroundColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
vm.categoryData.forEach(function(cat){
labels.push(cat.category);
dataValues.push(cat.totalAmount);
});
vm.chartData={
labels:labels,
datasets:[{
data:dataValues,
backgroundColor:backgroundColors
}]
};
};
vm.prepareMonthlyChartData=function(){
if(!vm.monthlyTrends)return;
var labels=[];
var dataValues=[];
vm.monthlyTrends.forEach(function(trend){
labels.push(trend.month);
dataValues.push(trend.totalSpend);
});
vm.chartData={
labels:labels,
datasets:[{
label:'Monthly Spend',
data:dataValues,
backgroundColor:'rgba(54,162,235,0.2)',
borderColor:'rgba(54,162,235,1)',
borderWidth:1
}]
};
vm.chartType='bar';
};
vm.onDateRangeChange=function(){
if(vm.dateRange.startDate&&vm.dateRange.endDate){
vm.loadCategorySpending();
}
};
vm.switchView=function(view){
vm.selectedView=view;
if(view==='category'){
vm.chartType='pie';
vm.loadCategorySpending();
}else if(view==='monthly'){
vm.chartType='bar';
vm.loadMonthlyTrends();
}
};
vm.loadCategorySpending();
}]);
})();