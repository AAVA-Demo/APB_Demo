(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['KpiCalculationService','CreditCardDataFactory','$scope','$interval',function(KpiCalculationService,CreditCardDataFactory,$scope,$interval){
var vm=this;
vm.kpis={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,cardCount:0};
vm.cards=[];
vm.loading=true;
vm.error=null;
function loadDashboardData(){
vm.loading=true;
KpiCalculationService.calculateKpis().then(function(kpiSummary){
vm.kpis=kpiSummary;
return CreditCardDataFactory.getCards();
}).then(function(cards){
vm.cards=cards;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
}
loadDashboardData();
var refreshInterval=$interval(function(){
loadDashboardData();
},30000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();