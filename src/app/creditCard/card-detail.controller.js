(function(){
'use strict';
angular.module('creditCardModule').controller('CardDetailController',CardDetailController);
CardDetailController.$inject=['CardManagementService','TransactionService','$scope','$state','card'];
function CardDetailController(CardManagementService,TransactionService,$scope,$state,card){
var vm=this;
vm.card=card;
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.goBack=goBack;
function init(){
loadTransactions();
}
function loadTransactions(){
var endDate=new Date().toISOString().split('T')[0];
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-3);
startDate=startDate.toISOString().split('T')[0];
TransactionService.getTransactions(startDate,endDate).then(function(allTransactions){
vm.transactions=allTransactions.filter(function(txn){return txn.cardId===vm.card.cardId;});
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transactions.';
vm.loading=false;
console.error('CardDetail transaction load error:',error);
});
}
function goBack(){
$state.go('cards');
}
init();
}
})();