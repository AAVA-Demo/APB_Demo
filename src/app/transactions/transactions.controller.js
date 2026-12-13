(function(){
'use strict';
angular.module('creditCardApp.transactions').controller('TransactionController',['TransactionService','CreditCardService','$scope',function(TransactionService,CreditCardService,$scope){
var vm=this;
vm.transactions=[];
vm.cards=[];
vm.pagination={currentPage:1,totalPages:1,totalRecords:0,pageSize:50};
vm.filterCriteria={cardId:'',startDate:null,endDate:null,searchTerm:'',pageNumber:1,pageSize:50};
vm.loading=true;
vm.error=null;
function initDateRange(){
var today=new Date();
var thirtyDaysAgo=new Date();
thirtyDaysAgo.setDate(today.getDate()-30);
vm.filterCriteria.startDate=thirtyDaysAgo.toISOString().split('T')[0];
vm.filterCriteria.endDate=today.toISOString().split('T')[0];
}
function loadCards(){
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
}).catch(function(error){
vm.error='Failed to load credit cards.';
});
}
function loadTransactions(){
vm.loading=true;
vm.error=null;
TransactionService.getTransactions(vm.filterCriteria).then(function(data){
vm.transactions=data.transactions||[];
vm.pagination=data.pagination||vm.pagination;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
}
vm.applyFilter=function(){
vm.filterCriteria.pageNumber=1;
loadTransactions();
};
vm.changePage=function(page){
vm.filterCriteria.pageNumber=page;
loadTransactions();
};
initDateRange();
loadCards();
loadTransactions();
}]);
})();