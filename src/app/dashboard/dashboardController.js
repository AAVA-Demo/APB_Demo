(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['DashboardService','$scope','$interval','$filter',function(DashboardService,$scope,$interval,$filter){
const vm=this;
vm.loading=true;
vm.kpiCards=[];
vm.error=null;
const currencyFilter=$filter('currency');
const numberFilter=$filter('number');
function loadKPIs(forceRefresh){
vm.loading=true;
DashboardService.getKPIs(forceRefresh).then(function(data){
vm.kpiCards=[
{title:'Monthly Spend',value:data.monthlySpend,formattedValue:currencyFilter(data.monthlySpend),icon:'fa-calendar',trend:'neutral'},
{title:'Total Credit Limit',value:data.totalCreditLimit,formattedValue:currencyFilter(data.totalCreditLimit),icon:'fa-credit-card',trend:'neutral'},
{title:'Available Credit',value:data.availableCredit,formattedValue:currencyFilter(data.availableCredit),icon:'fa-check-circle',trend:'up'},
{title:'Outstanding Amount',value:data.outstandingAmount,formattedValue:currencyFilter(data.outstandingAmount),icon:'fa-exclamation-circle',trend:'down'}
];
vm.lastUpdated=data.lastUpdated;
vm.cardCount=data.cardCount;
vm.loading=false;
vm.error=null;
},function(error){
vm.loading=false;
vm.error='Failed to load dashboard data. Please try again.';
});
}
loadKPIs(false);
const refreshInterval=$interval(function(){
loadKPIs(true);
},300000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
vm.refresh=function(){
loadKPIs(true);
};
}]);
})();