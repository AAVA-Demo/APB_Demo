(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('DashboardKpiController',['KpiCalculationService','CreditCardDataFactory','$scope','$interval',function(KpiCalculationService,CreditCardDataFactory,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.refreshKpis=function(){
vm.loading=true;
vm.error=null;
KpiCalculationService.getKpis().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data. Please try again.';
vm.loading=false;
});
};
vm.refreshKpis();
var refreshInterval=$interval(function(){
vm.refreshKpis();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();