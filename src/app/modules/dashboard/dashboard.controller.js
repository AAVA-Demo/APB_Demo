(function(){
'use strict';
angular.module('creditCardDashboard').controller('DashboardController',['$scope','$interval','KpiCalculationService','CreditCardDataService',function($scope,$interval,KpiCalculationService,CreditCardDataService){
var vm=this;
vm.cards=[];
vm.kpi={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,lastRefreshed:null};
vm.loading=false;
vm.error=null;
vm.loadDashboard=function(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards().then(function(cards){
vm.cards=cards;
return KpiCalculationService.calculateKPIs(cards);
}).then(function(kpi){
vm.kpi=kpi;
vm.loading=false;
},function(error){
vm.error='Failed to load dashboard data';
vm.loading=false;
});
};
vm.loadDashboard();
var refreshInterval=$interval(function(){
vm.loadDashboard();
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();