(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','KPIAggregationService','AuthService','$timeout',function($scope,KPIAggregationService,AuthService,$timeout){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
var userId=AuthService.getUserId();
KPIAggregationService.getKPIs(userId).then(function(kpis){
vm.kpiData=kpis;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
};
vm.refresh=function(){
KPIAggregationService.clearCache();
vm.init();
};
vm.init();
}]);
})();