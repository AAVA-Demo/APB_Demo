(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['creditCardDataFactory','kpiCalculationService',function(creditCardDataFactory,kpiCalculationService){
const vm=this;
vm.kpis={totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0};
vm.loading=true;
vm.error=null;
vm.cards=[];
vm.init=function(){
vm.loading=true;
vm.error=null;
creditCardDataFactory.fetchCreditCards().then(function(data){
vm.cards=data;
vm.kpis=kpiCalculationService.calculateKPIs(data);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load dashboard data. Please try again.';
vm.loading=false;
});
};
vm.formatCurrency=function(value){
return '$'+Number(value||0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
vm.init();
}]);
})();