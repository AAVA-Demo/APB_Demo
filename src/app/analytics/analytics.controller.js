(function(){
'use strict';
angular.module('creditCardApp').controller('AnalyticsController',['DataAggregationService','CategoryClassificationService','$scope','$filter',function(DataAggregationService,CategoryClassificationService,$scope,$filter){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.categories=CategoryClassificationService.getCategories();
vm.chartData={categoryChart:{labels:[],data:[],options:{responsive:true,maintainAspectRatio:false,legend:{display:true,position:'right'}}},trendChart:{labels:[],series:['Monthly Spend'],data:[[]],options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return'$'+value;}}}]}}}};
function loadAnalytics(){
vm.loading=true;
DataAggregationService.getSpendingAnalytics().then(function(analytics){
vm.analytics=analytics;
prepareChartData();
vm.loading=false;
vm.error=null;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
});
}
function prepareChartData(){
vm.chartData.categoryChart.labels=vm.analytics.categoryBreakdown.map(function(cat){return cat.category;});
vm.chartData.categoryChart.data=vm.analytics.categoryBreakdown.map(function(cat){return cat.amount;});
vm.chartData.trendChart.labels=vm.analytics.monthlyTrends.map(function(trend){return trend.month;});
vm.chartData.trendChart.data[0]=vm.analytics.monthlyTrends.map(function(trend){return trend.totalAmount;});
}
vm.filterByCategory=function(category){
vm.selectedCategory=vm.selectedCategory===category?null:category;
};
vm.getCategorySpend=function(category){
var cat=vm.analytics.categoryBreakdown.find(function(c){return c.category===category;});
return cat?cat.amount:0;
};
loadAnalytics();
}]);
})();