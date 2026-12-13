(function(){
'use strict';
angular.module('dashboardModule').controller('DashboardController',['CreditCardRepository','TransactionService','KPICalculator','$q',function(CreditCardRepository,TransactionService,KPICalculator,$q){
var vm=this;
vm.kpis={};
vm.loading=true;
function init(){
$q.all({cards:CreditCardRepository.getAllCards('user1'),transactions:TransactionService.getMonthlyTransactions('user1')}).then(function(data){
vm.cards=data.cards;
vm.transactions=data.transactions;
vm.kpis=KPICalculator.computeKPIs(data.cards,data.transactions);
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load dashboard data';
});
}
init();
}]);
})();