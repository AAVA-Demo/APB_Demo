(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
Promise.all([AnalyticsService.getCategorySpending(),AnalyticsService.getMonthlyTrends()]).then(function(results){
vm.categoryData=results[0];
vm.trendData=results[1];
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.init();
}]);
})();