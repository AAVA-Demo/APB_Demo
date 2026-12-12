(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['$scope','KpiAggregationService','$interval',function($scope,KpiAggregationService,$interval){
var vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:null};
vm.loading=true;
vm.error=null;
vm.userId='user-12345';
vm.loadKPIs=function(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKPIs(vm.userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard KPIs. Please try again.';
vm.loading=false;
});
};
vm.loadKPIs();
var refreshInterval=$interval(function(){
vm.loadKPIs();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();