(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',['$scope','DataAggregationService','AuthService','$interval',function($scope,DataAggregationService,AuthService,$interval){
const vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
vm.loading=true;
vm.error=null;
function loadKPIs(){
AuthService.validateSession().then(function(user){
return DataAggregationService.getConsolidatedKPIs(user.userId);
}).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
$scope.$apply();
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
$scope.$apply();
});
}
loadKPIs();
const refreshInterval=$interval(function(){
AuthService.validateSession().then(function(user){
return DataAggregationService.getConsolidatedKPIs(user.userId);
}).then(function(kpis){
vm.kpis=kpis;
});
},30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();