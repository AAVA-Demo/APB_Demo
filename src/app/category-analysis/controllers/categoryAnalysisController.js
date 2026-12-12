(function(){
'use strict';
angular.module('creditCard.categoryAnalysis').controller('CategoryAnalysisController',['$scope','TransactionApiService','CategorizationFactory',function($scope,TransactionApiService,CategorizationFactory){
var vm=this;
vm.categoryData=[];
vm.selectedCategory=null;
vm.transactions=[];
vm.loading=true;
vm.error=null;
var userId='user123';
var cardId=null;
function loadCategoryAnalysis(){
vm.loading=true;
TransactionApiService.getTransactions(userId,cardId).then(function(transactions){
vm.transactions=transactions;
vm.categoryData=CategorizationFactory.aggregateByCategory(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load category analysis';
vm.loading=false;
});
}
loadCategoryAnalysis();
vm.onCategorySelected=function(category){
vm.selectedCategory=category;
};
vm.getFilteredTransactions=function(){
if(!vm.selectedCategory){return[];}
return vm.transactions.filter(function(txn){return txn.category===vm.selectedCategory.category;});
};
}]);
})();