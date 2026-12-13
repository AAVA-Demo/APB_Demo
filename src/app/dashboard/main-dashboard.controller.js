(function(){
'use strict';
angular.module('creditCardApp').controller('MainDashboardController',['$scope','DashboardService',function($scope,DashboardService){
var vm=this;
vm.summary={};
vm.kpiWidgets=[];
vm.isLoading=true;
vm.error=null;
vm.$onInit=function(){
loadDashboard();
};
function loadDashboard(){
vm.isLoading=true;
DashboardService.getDashboardSummary().then(function(data){
vm.summary=data;
vm.kpiWidgets=transformToWidgets(data);
vm.isLoading=false;
vm.error=null;
}).catch(function(error){
vm.error='Failed to load dashboard. Please try again.';
vm.isLoading=false;
});
}
function transformToWidgets(summary){
return[{label:'Monthly Spend',value:summary.monthlySpend,icon:'fa-credit-card',colorClass:'text-primary',format:'currency'},{label:'Total Credit Limit',value:summary.totalCreditLimit,icon:'fa-bank',colorClass:'text-success',format:'currency'},{label:'Available Credit',value:summary.availableCredit,icon:'fa-money',colorClass:'text-info',format:'currency'},{label:'Outstanding Amount',value:summary.outstandingAmount,icon:'fa-exclamation-circle',colorClass:'text-warning',format:'currency'}];
}
vm.retry=function(){
loadDashboard();
};
}]);
})();