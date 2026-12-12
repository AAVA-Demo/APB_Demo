(function(){
'use strict';
angular.module('analytics.module').controller('AnalyticsController',['$scope','AnalyticsService','CategoryService','$filter',function($scope,AnalyticsService,CategoryService,$filter){
var vm=this;
vm.analytics={};
vm.categories=[];
vm.filters={startDate:null,endDate:null,cardId:null};
vm.chartData={categoryChart:null,trendChart:null,cardChart:null};
vm.loading=true;
vm.error=null;
vm.init=function(){
CategoryService.getCategories().then(function(categories){
vm.categories=categories;
return vm.loadAnalytics();
}).catch(function(err){
vm.error='Failed to load analytics';
vm.loading=false;
$scope.$apply();
});
};
vm.loadAnalytics=function(){
vm.loading=true;
return AnalyticsService.getSpendingAnalytics(vm.filters).then(function(data){
vm.analytics=data;
vm.prepareChartData();
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
};
vm.prepareChartData=function(){
vm.chartData.categoryChart={labels:vm.analytics.categoryBreakdown.map(function(c){return c.category;}),datasets:[{data:vm.analytics.categoryBreakdown.map(function(c){return c.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]};
vm.chartData.trendChart={labels:vm.analytics.monthlyTrends.map(function(m){return m.month;}),datasets:[{label:'Monthly Spend',data:vm.analytics.monthlyTrends.map(function(m){return m.amount;}),borderColor:'#36A2EB',fill:false}]};
vm.chartData.cardChart={labels:vm.analytics.cardWiseSpend.map(function(c){return c.cardName;}),datasets:[{data:vm.analytics.cardWiseSpend.map(function(c){return c.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0']}]};
};
vm.onFilterChange=function(){
vm.loadAnalytics();
};
vm.init();
}]);
})();