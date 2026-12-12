(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('AnalyticsController',['$scope','AnalyticsService',function($scope,AnalyticsService){
var vm=this;
vm.analytics={};
vm.loading=false;
vm.error=null;
vm.dateRange={startDate:new Date(new Date().setMonth(new Date().getMonth()-6)).toISOString().split('T')[0],endDate:new Date().toISOString().split('T')[0]};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(function(analytics){
vm.analytics=analytics;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.updateDateRange=function(){
vm.loadAnalytics();
};
vm.loadAnalytics();
}]);
})();