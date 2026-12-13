(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.loadAnalytics=function(){
vm.loading=true;
const dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-6)),to:new Date()};
AnalyticsService.getCategorySpending(dateRange).then(function(data){
vm.categoryData=data;
vm.loading=false;
},function(err){
vm.error='Failed to load analytics';
vm.loading=false;
});
AnalyticsService.getMonthlyTrends(dateRange).then(function(data){
vm.trendData=data;
});
};
vm.loadAnalytics();
}]);
})();