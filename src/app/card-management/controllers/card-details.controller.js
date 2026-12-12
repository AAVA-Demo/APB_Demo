(function(){
'use strict';
angular.module('creditCardManagementModule').controller('CardDetailsController',['$scope','$routeParams','CardService','TransactionService',function($scope,$routeParams,CardService,TransactionService){
const vm=this;
vm.card=null;
vm.transactions=[];
vm.monthlySpend=0;
vm.loading=true;
vm.error=null;
vm.init=function(){
const cardId=$routeParams.cardId;
CardService.getCardById(cardId).then(function(cardData){
vm.card=cardData;
return TransactionService.getCardTransactions(cardId);
}).then(function(transactionData){
vm.transactions=transactionData;
vm.calculateMonthlySpend();
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load card details. Please try again.';
vm.loading=false;
});
};
vm.calculateMonthlySpend=function(){
const now=new Date();
const currentMonth=now.getMonth();
const currentYear=now.getFullYear();
vm.monthlySpend=vm.transactions.filter(function(t){
const tDate=new Date(t.transactionDate);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
}).reduce(function(sum,t){return sum+t.amount;},0);
};
vm.init();
}]);
})();