(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardUIController',['KPIAggregationService','CreditCardDataSource','TransactionHistoryService','$scope','$interval',function(KPIAggregationService,CreditCardDataSource,TransactionHistoryService,$scope,$interval){
var vm=this;
vm.kpis=[];
vm.loading=true;
vm.error=null;
var userId='user123';
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPIAggregationService.getKPIs(userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,60000);
$scope.$on('$destroy',function(){if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();