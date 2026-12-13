(function(){
'use strict';
angular.module('creditCardDashboard').service('TransactionService',['ApiService','$q',function(ApiService,$q){
var vm=this;
vm.getMonthlySpend=function(){
var currentMonth=new Date().toISOString().slice(0,7);
return ApiService.get('/transactions?month='+currentMonth).then(function(transactions){
var total=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
return total;
});
};
vm.getOutstandingAmount=function(){
return ApiService.get('/transactions?status=pending').then(function(transactions){
var total=transactions.reduce(function(sum,txn){return sum+(txn.amount||0);},0);
return total;
});
};
}]);
})();