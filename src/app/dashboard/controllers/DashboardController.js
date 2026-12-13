(function(){
'use strict';
angular.module('dashboard').controller('DashboardController',['$scope','$interval','KPIAggregationService','CreditCardDataService',function($scope,$interval,KPIAggregationService,CreditCardDataService){
const vm=this;
vm.kpis={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.init=function(){
vm.loadDashboardData();
const refreshInterval=$interval(()=>{
vm.loadDashboardData();
},30000);
$scope.$on('$destroy',()=>{
$interval.cancel(refreshInterval);});
};
vm.loadDashboardData=function(){
vm.loading=true;
vm.error=null;
CreditCardDataService.getAllCards().then(cards=>{
vm.cards=cards;
vm.kpis=KPIAggregationService.calculateKPIs(cards);
vm.loading=false;}).catch(error=>{
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
console.error('Dashboard load error:',error);});
};
vm.formatCurrency=function(amount){
return'₹'+amount.toLocaleString('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
};
vm.init();
}]);
DashboardController.$inject=['$scope','$interval','KPIAggregationService','CreditCardDataService'];
})();