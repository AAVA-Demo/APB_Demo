(function(){
'use strict';
angular.module('creditCardApp')
.controller('TransactionController',['$scope','TransactionDataService','CreditCardDataService','AuthService',function($scope,TransactionDataService,CreditCardDataService,AuthService){
var vm=this;
vm.transactions=[];
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.filters={cardId:null,category:null,startDate:null,endDate:null,searchTerm:''};
vm.currentPage=1;
vm.pageSize=20;
function loadTransactions(){
vm.loading=true;
vm.error=null;
var filterParams={};
if(vm.filters.cardId)filterParams.cardId=vm.filters.cardId;
if(vm.filters.category)filterParams.category=vm.filters.category;
if(vm.filters.startDate)filterParams.startDate=new Date(vm.filters.startDate);
if(vm.filters.endDate)filterParams.endDate=new Date(vm.filters.endDate);
if(vm.filters.searchTerm)filterParams.searchTerm=vm.filters.searchTerm;
TransactionDataService.searchTransactions(filterParams).then(function(transactions){
vm.transactions=transactions;
return CreditCardDataService.getAllCards('user123');
}).then(function(cards){
vm.cards=cards;
vm.transactions.forEach(function(t){
var card=cards.find(function(c){return c.cardId===t.cardId;});
if(card){
t.cardName=card.bankName+' '+card.cardNumber;
}
});
vm.loading=false;
}).catch(function(err){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
}
vm.applyFilters=function(){
loadTransactions();
};
vm.resetFilters=function(){
vm.filters={cardId:null,category:null,startDate:null,endDate:null,searchTerm:''};
loadTransactions();
};
vm.viewDetails=function(transaction){
vm.selectedTransaction=transaction;
};
loadTransactions();
}]);
})();