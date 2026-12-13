(function(){
'use strict';
angular.module('app.transactions').controller('TransactionController',['$scope','TransactionDataFactory','CardManagementService',function($scope,TransactionDataFactory,CardManagementService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.transactions=[];
vm.cards=[];
vm.pagination={currentPage:1,pageSize:50,totalRecords:0,totalPages:0};
vm.selectedCardId=null;
vm.filterByCard=function(cardId){
vm.selectedCardId=cardId;
vm.loadTransactions(1);
};
vm.goToPage=function(page){
if(page<1||page>vm.pagination.totalPages)return;
vm.loadTransactions(page);
};
vm.loadTransactions=function(page){
vm.loading=true;
TransactionDataFactory.getTransactions(page,vm.pagination.pageSize,vm.selectedCardId).then(function(response){
vm.transactions=response.transactions;
vm.pagination=response.pagination;
vm.loading=false;
}).catch(function(){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
};
function init(){
CardManagementService.getCards().then(function(cards){
vm.cards=cards;
return vm.loadTransactions(1);
});
}
init();
}]);
})();