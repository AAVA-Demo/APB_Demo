(function(){
'use strict';
angular.module('transactionAnalytics').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.categoryData=null;
vm.trendData=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
AnalyticsService.getSpendingInsights().then(function(data){
vm.categoryData=data.categorySpending;
vm.trendData=data.monthlyTrend;
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.init();
}]);
})();