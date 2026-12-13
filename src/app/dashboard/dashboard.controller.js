(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['KPICalculationService','CreditCardDataService','AuthService','$scope','$interval',function(KPICalculationService,CreditCardDataService,AuthService,$scope,$interval){
var vm=this;
vm.kpis=[];
vm.loading=true;
vm.error=null;
var userId=AuthService.getUserId();
function loadKPIs(){
vm.loading=true;
vm.error=null;
KPICalculationService.calculateKPIs(userId).then(function(kpis){
vm.kpis=kpis;
vm.loading=false;
},function(error){
vm.error='Failed to load KPI data';
vm.loading=false;
});
}
loadKPIs();
var refreshInterval=$interval(loadKPIs,30000);
$scope.$on('$destroy',function(){if(refreshInterval){$interval.cancel(refreshInterval);}});
}]);
})();