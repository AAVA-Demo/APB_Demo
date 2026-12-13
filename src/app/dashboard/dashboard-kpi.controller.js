(function(){
'use strict';
angular.module('dashboard.kpi',[]).controller('DashboardKPIController',['KPICalculationService','CreditCardDataService','TransactionProcessingService','$scope','$interval',function(KPICalculationService,CreditCardDataService,TransactionProcessingService,$scope,$interval){
var vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
function loadKPIs(){
vm.loading=true;
KPICalculationService.calculateKPIs()
.then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load KPIs';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){
$interval.cancel(refreshInterval);
});
}]);
})();