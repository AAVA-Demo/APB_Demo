(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardController',['CreditCardDataService','TransactionService','KpiCalculatorService',function(CreditCardDataService,TransactionService,KpiCalculatorService){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.init=function(){
const userId='user123';
Promise.all([CreditCardDataService.fetchCards(),TransactionService.fetchMonthlyTransactions(userId)]).then(results=>{
const cards=results[0];
const transactions=results[1];
vm.kpis=KpiCalculatorService.calculateKPIs(cards,transactions);
vm.loading=false;
}).catch(err=>{console.error('Error loading dashboard:',err);vm.loading=false;});
};
vm.init();
}]);
})();