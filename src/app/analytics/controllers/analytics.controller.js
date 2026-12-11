(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService','$filter',function($scope,AnalyticsService,$filter){
const vm=this;
vm.loading=true;
vm.error=null;
vm.analyticsData=null;
vm.categoryChartData=[];
vm.categoryChartLabels=[];
vm.monthlyChartData=[];
vm.monthlyChartLabels=[];
AnalyticsService.getSpendingAnalytics().then(function(data){
vm.analyticsData=data;
vm.categoryChartLabels=data.categorySpends.map(function(c){return c.category;});
vm.categoryChartData=data.categorySpends.map(function(c){return c.totalSpend;});
vm.monthlyChartLabels=data.monthlyTrends.map(function(m){return m.month;});
vm.monthlyChartData=data.monthlyTrends.map(function(m){return m.totalSpend;});
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}]);
})();