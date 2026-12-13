(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['$scope','$interval','creditCardService','transactionProcessingService','kpiCalculatorFactory','toastr',function($scope,$interval,creditCardService,transactionProcessingService,kpiCalculatorFactory,toastr){
var vm=this;
vm.kpis=null;
vm.cards=[];
vm.loading=true;
function loadDashboardData(){
vm.loading=true;
var userId='user123';
var cardsPromise=creditCardService.getCards(userId);
var summaryPromise=transactionProcessingService.getMonthlySummary(userId);
Promise.all([cardsPromise,summaryPromise]).then(function(results){
vm.cards=results[0];
var summary=results[1];
vm.kpis=kpiCalculatorFactory.calculateKPIs(vm.cards,summary);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.loading=false;
toastr.error('Failed to load dashboard data','Error');
console.error('Dashboard load error:',error);
$scope.$apply();
});
}
loadDashboardData();
var refreshInterval=$interval(function(){
loadDashboardData();
},300000);
$scope.$on('$destroy',function(){
if(refreshInterval){
$interval.cancel(refreshInterval);
}
});
}]);
})();