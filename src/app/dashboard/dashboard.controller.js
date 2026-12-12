(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['FinancialOverviewService','AuthService','$scope','$interval'];
function DashboardController(FinancialOverviewService,AuthService,$scope,$interval){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.error=null;
activate();
function activate(){
AuthService.validateUser().then(user=>{
loadKPIs(user.userId);
startAutoRefresh(user.userId);
}).catch(err=>{vm.error='Authentication failed';vm.loading=false;});
}
function loadKPIs(userId){
vm.loading=true;
FinancialOverviewService.getKPIs(userId).then(kpis=>{vm.kpis=kpis;vm.loading=false;}).catch(err=>{vm.error='Failed to load KPIs';vm.loading=false;});
}
function startAutoRefresh(userId){
const refreshInterval=$interval(()=>{
FinancialOverviewService.refreshKPIs(userId).then(kpis=>vm.kpis=kpis);
},30000);
$scope.$on('$destroy',()=>$interval.cancel(refreshInterval));
}
}
})();