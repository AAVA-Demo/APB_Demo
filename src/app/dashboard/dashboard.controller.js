(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','KPIService','kpiData',function($scope,$interval,KPIService,kpiData){
var vm=this;
vm.kpiData=kpiData;
vm.isLoading=false;
vm.kpiWidgets=[
{label:'Monthly Spend',value:vm.kpiData.monthlySpend,icon:'glyphicon-credit-card',unit:'$'},
{label:'Total Credit Limit',value:vm.kpiData.totalCreditLimit,icon:'glyphicon-list-alt',unit:'$'},
{label:'Available Credit',value:vm.kpiData.availableCredit,icon:'glyphicon-ok-circle',unit:'$'},
{label:'Outstanding Amount',value:vm.kpiData.outstandingAmount,icon:'glyphicon-exclamation-sign',unit:'$'}
];
var refreshInterval=$interval(function(){
KPIService.getKPIs().then(function(data){
vm.kpiData=data;
vm.kpiWidgets[0].value=data.monthlySpend;
vm.kpiWidgets[1].value=data.totalCreditLimit;
vm.kpiWidgets[2].value=data.availableCredit;
vm.kpiWidgets[3].value=data.outstandingAmount;
});
},60000);
$scope.$on('$destroy',function(){
if(refreshInterval)$interval.cancel(refreshInterval);
});
}]);
})();