(function(){
'use strict';
angular.module('creditCardApp.dashboard').controller('KpiDashboardController',['KpiAggregationService','CreditCardDataFactory','$scope','$interval',function(KpiAggregationService,CreditCardDataFactory,$scope,$interval){
var vm=this;
vm.kpiData=null;
vm.loading=true;
vm.error=null;
vm.triggerRefresh=function(){
vm.loading=true;
vm.error=null;
KpiAggregationService.getKpiSummary().then(function(data){
vm.kpiData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI summary. Please try again.';
vm.loading=false;
});
};
vm.triggerRefresh();
var autoRefresh=$interval(function(){
vm.triggerRefresh();
},30000);
$scope.$on('$destroy',function(){
if(autoRefresh){
$interval.cancel(autoRefresh);
}
});
}]);
})();