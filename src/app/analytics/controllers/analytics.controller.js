(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsGatewayService','TransactionDataService','CategoryEngineService',function($scope,AnalyticsGatewayService,TransactionDataService,CategoryEngineService){
var vm=this;
vm.analyticsData=null;
vm.isLoading=true;
vm.errorMessage=null;
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.period=12;
vm.updatePeriod=function(newPeriod){
vm.period=newPeriod;
loadAnalytics();
};
vm.onCategorySelected=function(category){
vm.selectedCategory=category;
TransactionDataService.getTransactionsByCategory(category).then(function(transactions){
vm.filteredTransactions=transactions;
},function(error){
vm.filteredTransactions=[];
});
};
function loadAnalytics(){
vm.isLoading=true;
AnalyticsGatewayService.getAnalytics(vm.period).then(function(data){
vm.analyticsData=data;
vm.isLoading=false;
},function(error){
vm.errorMessage='Failed to load analytics data';
vm.isLoading=false;
});
}
loadAnalytics();
$scope.$watch('vm.analyticsData',function(newVal){
if(newVal&&newVal.categorySpending){vm.categoryChartData=prepareCategoryChartData(newVal.categorySpending);vm.trendChartData=prepareTrendChartData(newVal.monthlyTrends);}});
function prepareCategoryChartData(categorySpending){
var labels=[];
var data=[];
var colors=[];
categorySpending.forEach(function(cat){
labels.push(cat.categoryName||cat.category);
data.push(cat.spendAmount||cat.amount);
colors.push(CategoryEngineService.getCategoryColor(cat.categoryName||cat.category));
});
return{labels:labels,data:data,colors:colors};
}
function prepareTrendChartData(monthlyTrends){
var labels=[];
var data=[];
monthlyTrends.forEach(function(trend){
labels.push(trend.monthYear||trend.month);
data.push(trend.totalAmount||trend.totalSpend);
});
return{labels:labels,data:data};
}
}]);
})();