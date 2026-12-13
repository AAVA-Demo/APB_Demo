(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','$scope','NotificationService',function(AnalyticsService,$scope,NotificationService){
var vm=this;
vm.analyticsData={};
vm.loading=true;
vm.init=function(){
AnalyticsService.getSpendingAnalytics().then(function(data){
vm.analyticsData=data;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.loading=false;
NotificationService.showError('Failed to load analytics data');
$scope.$apply();
});
};
vm.init();
}]);
})();