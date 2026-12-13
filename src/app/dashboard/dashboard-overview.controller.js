(function(){
'use strict';
angular.module('creditCardApp').controller('DashboardOverviewController',['CreditCardDataService','TransactionService','KpiCalculatorService','$q',function(CreditCardDataService,TransactionService,KpiCalculatorService,$q){
const vm=this;
vm.kpis={};
vm.loading=true;
vm.init=function(){
const userId='user123';
$q.all([CreditCardDataService.fetchCards(),TransactionService.fetchTransactions(userId)]).then(results=>{
const cards=results[0];
const transactions=results[1];
vm.kpis=KpiCalculatorService.computePortfolioKPIs(cards,transactions);
vm.loading=false;
}).catch(err=>{console.error('Error:',err);vm.loading=false;});
};
vm.init();
}]);
})();