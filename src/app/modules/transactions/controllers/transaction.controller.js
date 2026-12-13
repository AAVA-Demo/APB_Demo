(function(){
'use strict';
angular.module('app.transactions').controller('TransactionController',['TransactionService','TransactionFilterService','CardDataService','$scope',function(TransactionService,TransactionFilterService,CardDataService,$scope){
var vm=this;
vm.transactions=[];
vm.filteredTransactions=[];
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.filter={cardIds:[],startDate:null,endDate:null,category:null};
vm.selectedCard=null;
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.init=function(){
vm.loading=true;
CardDataService.getAllCards().then(function(cards){
vm.cards=cards;
return TransactionService.getTransactions();
}).then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
vm.loading=false;
},function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
};
vm.applyFilter=function(){
var filterObj={};
if(vm.selectedCard){
filterObj.cardIds=[vm.selectedCard];
}
if(vm.filter.startDate){
filterObj.startDate=vm.filter.startDate;
}
if(vm.filter.endDate){
filterObj.endDate=vm.filter.endDate;
}
if(vm.filter.category){
filterObj.category=vm.filter.category;
}
vm.filteredTransactions=TransactionFilterService.applyFilter(vm.transactions,filterObj);
};
vm.clearFilter=function(){
vm.selectedCard=null;
vm.filter={cardIds:[],startDate:null,endDate:null,category:null};
vm.filteredTransactions=vm.transactions;
};
vm.init();
}]);
})();