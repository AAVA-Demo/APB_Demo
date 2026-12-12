(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsService','UserProfileService',function($scope,AnalyticsService,UserProfileService){
var vm=this;
vm.trendData=[];
vm.categoryData=[];
vm.loading=true;
UserProfileService.getCurrentUser().then(function(user){
AnalyticsService.getSpendingInsights(user.userId).then(function(data){
vm.trendData=data.monthlyTrends;
vm.categoryData=data.categorySpends;
vm.loading=false;
});
});
}]);
})();