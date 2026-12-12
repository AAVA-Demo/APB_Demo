(function(){
'use strict';
angular.module('creditCard.management').controller('CardManagementController',CardManagementController);
CardManagementController.$inject=['CreditCardService','TransactionService','UserProfileService','CardAnalyticsFactory','$scope','$filter'];
function CardManagementController(CreditCardService,TransactionService,UserProfileService,CardAnalyticsFactory,$scope,$filter){
const vm=this;
vm.cards=[];
vm.cardAnalytics=[];
vm.loading=true;
vm.error=null;
vm.filterStatus='';
vm.sortBy='monthlySpend';
vm.sortReverse=true;
vm.userProfile=null;
function init(){
vm.loading=true;
vm.error=null;
const userId='U001';
vm.userProfile=UserProfileService.getMockProfile();
if(vm.userProfile){
vm.cards=CreditCardService.getMockCards();
const allTransactions=TransactionService.getMockTransactions();
const cardTransactionMap={};
vm.cards.forEach(card=>{
cardTransactionMap[card.cardId]=allTransactions.filter(txn=>txn.cardId===card.cardId);
});
vm.cardAnalytics=CardAnalyticsFactory.analyzeCardSpending(vm.cards,cardTransactionMap);
vm.loading=false;
}else{
vm.error='Failed to load user profile';
vm.loading=false;
}
}
vm.applyFilter=function(){
let filtered=vm.cardAnalytics;
if(vm.filterStatus){
filtered=$filter('filter')(filtered,{status:vm.filterStatus});
}
return $filter('orderBy')(filtered,vm.sortBy,vm.sortReverse);
};
vm.setSortBy=function(field){
if(vm.sortBy===field){
vm.sortReverse=!vm.sortReverse;
}else{
vm.sortBy=field;
vm.sortReverse=true;
}
};
init();
}
})();