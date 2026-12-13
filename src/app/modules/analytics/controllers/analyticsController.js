(function(){
'use strict';
angular.module('analytics').controller('AnalyticsController',['$scope','analyticsService','transactionFactory','kpiService',AnalyticsController]);
function AnalyticsController($scope,analyticsService,transactionFactory,kpiService){
var vm=this;
vm.spendingAnalytics=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
vm.loadAnalytics();
};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
analyticsService.getSpendingAnalytics().then(function(data){
vm.spendingAnalytics=data;
vm.loading=false;
$scope.$broadcast('analyticsDataLoaded',data);
}).catch(function(err){
vm.error='Failed to load analytics: '+(err.message||'Unknown error');
vm.loading=false;
});
};
vm.init();
}
})();