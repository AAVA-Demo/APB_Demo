(function(){
'use strict';
angular.module('creditCard.dashboard').controller('DashboardController',DashboardController);
DashboardController.$inject=['CreditCardService','TransactionService','KPIAggregatorFactory','$scope','$interval'];
function DashboardController(CreditCardService,TransactionService,KPIAggregatorFactory,$scope,$interval){
const vm=this;
vm.kpiData={};
vm.loading=true;
vm.error=null;
vm.lastUpdated=null;
function loadDashboardData(){
vm.loading=true;
vm.error=null;
const userId='U001';
const cards=CreditCardService.getMockCards();
const transactions=TransactionService.getMockTransactions();
if(cards&&transactions){
vm.kpiData=KPIAggregatorFactory.calculateKPIs(cards,transactions);
vm.lastUpdated=new Date();
vm.loading=false;
}else{
vm.error='Failed to load dashboard data';
vm.loading=false;
}
}
loadDashboardData();
const refreshInterval=$interval(function(){
loadDashboardData();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}
})();