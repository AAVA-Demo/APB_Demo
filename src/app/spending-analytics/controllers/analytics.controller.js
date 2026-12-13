(function(){
'use strict';
angular.module('spendingAnalytics.module').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.analytics=null;
vm.dateRange=null;
vm.init=function(){
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(data){
vm.analytics=data;
vm.loading=false;
$scope.$broadcast('analyticsDataLoaded',data);
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.refresh=function(){
vm.loading=true;
vm.error=null;
vm.init();
};
vm.init();
}]);
})();